// fixtures/baseTest.ts
import { test as base } from '@playwright/test';
import { createLogger } from '../utils/LoggerUtil'
import type { Logger } from 'winston';

type TestFixtures = {
  log: Logger;
};

export const test = base.extend<TestFixtures>({
  log: async ({ page }, use, testInfo) => {
    void page;
    const log = createLogger(testInfo.parallelIndex);

    log.info(`▶ START: ${testInfo.title} (${testInfo.file.split('/').pop()})`);

    await use(log);

    if (testInfo.status === 'failed' || testInfo.status === 'timedOut') {
      log.error(`✖ FAILED: ${testInfo.title} — ${testInfo.error?.message}`);
    } else {
      log.info(`✔ PASSED: ${testInfo.title} (${testInfo.duration}ms)`);
    }
  },
});

export { expect } from '@playwright/test';
