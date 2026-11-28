import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { stripEmojis, summarizeLectureWithGemini } from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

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

      let userMessage = rawMessage;
      if (status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('GEMINI_API_KEY')) {
        userMessage = 'API 키 설정을 확인해 주세요. Settings > Secrets 패널에서 GEMINI_API_KEY를 점검한 뒤 다시 시도해 주세요.';
      } else if (status === 429) {
        userMessage = '요청이 일시적으로 많습니다. 잠시 후 다시 시도해 주세요.';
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
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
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
