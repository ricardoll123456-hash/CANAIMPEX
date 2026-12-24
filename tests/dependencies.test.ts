import {readFileSync} from 'node:fs';
import {describe, expect, it} from 'vitest';

type Lock = {packages: Record<string, {version?: string}>};
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8')) as Lock;

function installed(name: string) {
  return Object.entries(lock.packages)
    .filter(([path]) => path === 'node_modules/' + name || path.endsWith('/node_modules/' + name))
    .map(([, entry]) => entry.version ?? '');
}

function atLeast(version: string, minimum: string) {
  const [a, b] = [version, minimum].map((value) => value.split('-')[0].split('.').map(Number));
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return true;
}

// Lowest maintained versions: raise them when a dependency publishes a maintenance release the site needs.
describe('locked dependency versions', () => {
  it.each([
    ['next', '16.5.2'],
    ['vite', '8.3.7'],
    ['cross-spawn', '7.1.1'],
  ])('keeps every installed copy of %s at %s or later', (name, minimum) => {
    const versions = installed(name);
    expect(versions.length).toBeGreaterThan(0);
    expect(versions.filter((version) => !atLeast(version, minimum))).toEqual([]);
  });
});
