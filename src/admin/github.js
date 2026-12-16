// Saves changes to your GitHub repository. Vercel then rebuilds the website.
// Everything goes into ONE commit, so you only get one rebuild per Publish.
import { config } from '../data/config';

const { owner, repo, branch } = config.github;
const API = `https://api.github.com/repos/${owner}/${repo}`;
const DATA_FILE = 'src/data/cars.json';

export class AdminError extends Error {}

async function call(token, path, { method = 'GET', body, raw = false } = {}) {
  let res;
  try {
    res = await fetch(API + path, {
      method,
      cache: 'no-store',
      headers: {
        Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new AdminError('Could not reach GitHub. Check your internet connection and try again.');
  }
  if (res.ok) return raw ? res.text() : res.json();
  const error = new AdminError(
    res.status === 401 ? 'GitHub did not accept this token. It may be wrong or expired. Disconnect and paste a new one.'
    : res.status === 403 || res.status === 404 ? `This token cannot change ${owner}/${repo}. When you create it, choose only that repository and set "Contents" to "Read and write".`
    : `GitHub returned an error (${res.status}). Try again in a minute.`
  );
  error.status = res.status;
  throw error;
}

export async function loadCars(token) {
  return JSON.parse(await call(token, `/contents/${DATA_FILE}?ref=${branch}`, { raw: true }));
}

/**
 * build(latestCars) must return { cars, add: [{ path, base64 }], remove: [repoPath] }.
 * It is run on the newest data from GitHub, so edits made elsewhere are not overwritten.
 */
export async function publish(token, message, build) {
  const head = (await call(token, `/git/ref/heads/${branch}`)).object.sha;
  const baseTree = (await call(token, `/git/commits/${head}`)).tree.sha;
  const latest = JSON.parse(await call(token, `/contents/${DATA_FILE}?ref=${head}`, { raw: true }));
  const { cars, add = [], remove = [] } = build(latest);

  const entries = await Promise.all(add.map(async (file) => {
    const blob = await call(token, '/git/blobs', { method: 'POST', body: { content: file.base64, encoding: 'base64' } });
    return { path: file.path, mode: '100644', type: 'blob', sha: blob.sha };
  }));
  const json = await call(token, '/git/blobs', { method: 'POST', body: { content: JSON.stringify(cars, null, 2) + '\n', encoding: 'utf-8' } });
  entries.push({ path: DATA_FILE, mode: '100644', type: 'blob', sha: json.sha });

  if (remove.length) {
    const existing = new Set((await call(token, `/git/trees/${baseTree}?recursive=1`)).tree.map((t) => t.path));
    remove.filter((p) => existing.has(p)).forEach((path) => entries.push({ path, mode: '100644', type: 'blob', sha: null }));
  }

  const tree = await call(token, '/git/trees', { method: 'POST', body: { base_tree: baseTree, tree: entries } });
  const commit = await call(token, '/git/commits', { method: 'POST', body: { message, tree: tree.sha, parents: [head] } });
  try {
    await call(token, `/git/refs/heads/${branch}`, { method: 'PATCH', body: { sha: commit.sha, force: false } });
  } catch (e) {
    if (e.status === 422 || e.status === 409) throw new AdminError('The site was changed somewhere else a moment ago. Press Publish again.');
    throw e;
  }
  return cars;
}
