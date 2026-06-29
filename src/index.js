import express from 'express';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { buildPrompt } from './prompt.js';
import { runClaude } from './claude.js';

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? 'output';
await mkdir(OUTPUT_DIR, { recursive: true });

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/generate', async (req, res) => {
  const topic = req.body?.topic?.trim();

  if (!topic) {
    return res.status(400).json({ error: '"topic" is required' });
  }

  try {
    const prompt = buildPrompt(topic);
    const content = await runClaude(prompt);

    const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const filename = `${slug}.md`;
    await writeFile(join(OUTPUT_DIR, filename), content, 'utf8');

    res.json({ topic, filename, content });
  } catch (err) {
    console.error('Claude execution failed:', err.message);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
