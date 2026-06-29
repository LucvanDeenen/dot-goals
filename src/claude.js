import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

const TIMEOUT_MS = 120_000;
const MAX_BUFFER = 10 * 1024 * 1024; // 10 MB

export async function runClaude(prompt) {
  const { stdout } = await execFileAsync(
    'claude',
    ['--print', prompt],
    {
      timeout: TIMEOUT_MS,
      maxBuffer: MAX_BUFFER,
    }
  );
  return stdout.trim();
}
