import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { summarizeLectureWithGemini } from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/summarize-lecture', async (req, res) => {
    try {
      const body = req.body ?? {};
      const sourceUrl = typeof body.sourceUrl === 'string' ? body.sourceUrl.trim().slice(0, 2000) : '';
      const resolvedTitle =
        typeof body.resolvedTitle === 'string' ? body.resolvedTitle.trim().slice(0, 500) : '';
      const resolvedAuthor =
        typeof body.resolvedAuthor === 'string' ? body.resolvedAuthor.trim().slice(0, 300) : '';
      const rawText = typeof body.rawText === 'string' ? body.rawText.trim().slice(0, 12000) : '';

      if (!sourceUrl) {
        return res.status(400).json({ error: 'sourceUrl is required.' });
      }

      const summary = await summarizeLectureWithGemini({
        sourceUrl,
        resolvedTitle,
        resolvedAuthor,
        rawText,
      });

      return res.json(summary);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to summarize lecture.';
      const status =
        typeof (error as { status?: number })?.status === 'number'
          ? (error as { status: number }).status
          : 500;
      console.error('Error in /api/summarize-lecture:', error);
      return res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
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
