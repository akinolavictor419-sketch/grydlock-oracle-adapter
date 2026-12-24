import { defineConfig } from 'vitest/config';

/**
 * Vitest configuration used by Stryker.
 *
 * Stryker's vitest runner forces the threads pool, which cannot be combined
 * with the main config's `execArgv: ['--expose-gc']` (worker_threads + V8
 * flags hangs the run). This config uses the threads pool with a single
 * worker and excludes benchmark tests so the mutation gate can run on every
 * platform.
 */
export default defineConfig({
  test: {
    pool: 'threads',
    maxWorkers: 1,
    exclude: ['tests/benchmarks/**', 'node_modules/**', 'dist/**'],
  },
});
