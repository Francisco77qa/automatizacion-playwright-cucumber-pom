import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, firefox, webkit } from 'playwright';
import { CustomWorld } from './world';

let browser: Browser;
let context: BrowserContext;

const browsers = { chromium, firefox, webkit };

BeforeAll(async function () {
  const browserName = (process.env.BROWSER || 'chromium') as keyof typeof browsers;
  const headless = process.env.HEADLESS !== 'false';

  browser = await browsers[browserName].launch({ headless });
});

Before(async function (this: CustomWorld) {
  context = await browser.newContext();
  this.page = await context.newPage();
});

After(async function (this: CustomWorld, scenario) {
  // Si el escenario falla, adjuntamos un screenshot al reporte HTML.
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }
  await this.page.close();
  await context.close();
});

AfterAll(async function () {
  await browser.close();
});
