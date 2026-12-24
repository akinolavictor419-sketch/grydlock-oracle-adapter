import { defineConfig } from 'vitest/config';

// Dedicated Vitest config for Stryker's vitest runner.
//
// The Stryker vitest runner forces the threads pool, which cannot be combined
// with the main config's `execArgv: ['--expose-gc']` (worker_threads + V8
// flags hangs the run). This config uses the threads pool with a single
// worker and excludes benchmark tests, which are slow to run for every
// mutant and are not meaningful mutation targets.
export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    pool: 'threads',
    maxWorkers: 1,
    exclude: ['**/node_modules/**', '**/dist/**', 'tests/benchmarks/**'],
  },
});
