import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { stripEmojis, summarizeLectureWithGemini } from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';
const OG_IMAGE_PATH = '/src/assets/images/og_social_card_1795859743877.jpg';

function resolveOrigin(req: express.Request): string {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl;
  }
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim();
  const proto = forwardedProto === 'https' || forwardedProto === 'http' ? forwardedProto : req.protocol || 'http';
  const rawHost = String(req.headers['x-forwarded-host'] || req.get('host') || '')
    .split(',')[0]
    .trim();
  const host = /^[a-zA-Z0-9.-]+(?::\d{1,5})?$/.test(rawHost) ? rawHost : `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function injectOpenGraphUrls(html: string, req: express.Request): string {
  const origin = resolveOrigin(req);
  const pageUrl = `${origin}/`;
  const imageUrl = `${origin}${OG_IMAGE_PATH}`;
  const canonicalTag = `<link rel="canonical" href="${pageUrl}" />`;

  const withCanonical = html.includes('<!-- OG_CANONICAL_PLACEHOLDER -->')
    ? html.replace('<!-- OG_CANONICAL_PLACEHOLDER -->', canonicalTag)
    : html.replace('</head>', `    ${canonicalTag}\n  </head>`);

  return withCanonical
    .replace('<meta property="og:url" content="/" />', `<meta property="og:url" content="${pageUrl}" />`)
    .replaceAll(`content="${OG_IMAGE_PATH}"`, `content="${imageUrl}"`)
    .replace('"url": "/"', `"url": "${pageUrl}"`)
    .replace(`"image": "${OG_IMAGE_PATH}"`, `"image": "${imageUrl}"`);
}

async function fetchYoutubeMetadataServer(
  url: string
): Promise<{ title: string; author: string } | null> {
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (!ytMatch) return null;

  const canonicalUrl = `https://www.youtube.com/watch?v=${ytMatch[1]}`;
  const endpoints = [
    `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
    `https://noembed.com/embed?url=${encodeURIComponent(canonicalUrl)}`,
  ];

  for (const endpoint of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(endpoint, { signal: controller.signal });
      if (response.ok) {
        const meta = (await response.json()) as { title?: string; author_name?: string };
        if (meta && typeof meta.title === 'string' && meta.title.trim()) {
          return {
            title: stripEmojis(meta.title),
            author: typeof meta.author_name === 'string' ? stripEmojis(meta.author_name) : '',
          };
        }
      }
    } catch {
      // Try next metadata endpoint
    } finally {
      clearTimeout(timer);
    }
  }

  return null;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/summarize-lecture', async (req, res) => {
    try {
      const body = req.body ?? {};
      const sourceUrl =
        typeof body.sourceUrl === 'string' ? body.sourceUrl.trim().slice(0, 2000) : '';
      let resolvedTitle =
        typeof body.resolvedTitle === 'string'
          ? stripEmojis(body.resolvedTitle).slice(0, 500)
          : '';
      let resolvedAuthor =
        typeof body.resolvedAuthor === 'string'
          ? stripEmojis(body.resolvedAuthor).slice(0, 300)
          : '';
      const rawText =
        typeof body.rawText === 'string' ? stripEmojis(body.rawText).slice(0, 12000) : '';

      if (!sourceUrl && !resolvedTitle && !rawText) {
        return res
          .status(400)
          .json({ error: '강의 링크, 제목 또는 필기 내용 중 하나 이상을 입력해 주세요.' });
      }

      if (sourceUrl && /youtube\.com|youtu\.be/i.test(sourceUrl) && (!resolvedTitle || !resolvedAuthor)) {
        const ytMeta = await fetchYoutubeMetadataServer(sourceUrl);
        if (ytMeta) {
          if (!resolvedTitle && ytMeta.title) {
            resolvedTitle = ytMeta.title;
          }
          if (!resolvedAuthor && ytMeta.author) {
            resolvedAuthor = ytMeta.author;
          }
        }
      }

      const summary = await summarizeLectureWithGemini({
        sourceUrl,
        resolvedTitle,
        resolvedAuthor,
        rawText,
      });

      return res.json(summary);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : '강의 요약 중 오류가 발생했습니다.';
      const status =
        typeof (error as { status?: number })?.status === 'number'
          ? (error as { status: number }).status
          : 500;
      console.error('Error in /api/summarize-lecture:', error);

      let userMessage = '강의 내용을 분석하는 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      if (status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('GEMINI_API_KEY')) {
        userMessage = 'API 키 설정을 확인해 주세요. Settings > Secrets 패널에서 GEMINI_API_KEY를 점검한 뒤 다시 시도해 주세요.';
      } else if (status === 429) {
        userMessage = '요청이 일시적으로 많습니다. 잠시 후 다시 시도해 주세요.';
      } else if (status === 503 || status === 504 || /UNAVAILABLE|high demand|시간이 초과/i.test(rawMessage)) {
        userMessage = 'AI 분석 서버에 일시적으로 요청이 몰리고 있습니다. 몇 초 후 다시 시도해 주세요.';
      } else if (!rawMessage.startsWith('{') && rawMessage.length <= 160) {
        userMessage = rawMessage;
      }

      return res
        .status(status >= 400 && status < 600 ? status : 500)
        .json({ error: userMessage });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        return next();
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        const html = injectOpenGraphUrls(transformed, req);
        return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        return next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const template = fs.readFileSync(distIndexPath, 'utf-8');
      const html = injectOpenGraphUrls(template, req);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
