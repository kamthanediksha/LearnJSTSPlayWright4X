# LearningPlaywright4x

A hands-on collection of beginner Playwright examples using TypeScript. The
examples cover Playwright Test, browser and page setup, isolated browser
contexts, locator and navigation commands, and login flows.

Repository: https://github.com/kamthanediksha/LearnJSTSPlayWright4X.git

## Requirements

- Node.js and npm
- Chromium (installed with Playwright)

## Install and run

Install the project dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

Run the Playwright Test specs:

```bash
npx playwright test
```

Run tests with a visible browser, run one spec, or open the HTML report:

```bash
npx playwright test --headed
npx playwright test tests/01_PlayWright_Basics/01_example.spec.ts
npx playwright show-report
```

The project currently has no npm scripts; use the Playwright CLI commands
above. The `02_multiple_context.ts` and `03_normal_pw.ts` files are standalone
learning examples, not Playwright Test specs, so they are not included in the
default `npx playwright test` run.

## Examples covered

### 1. A basic Playwright Test

In `tests/01_PlayWright_Basics/01_example.spec.ts`, the `test` function
defines tests and the `page` fixture provides a browser page:

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

The same file demonstrates locating a link by its accessible role and name,
clicking it, and checking that the destination heading is visible:

```ts
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(
    page.getByRole('heading', { name: 'Installation' }),
  ).toBeVisible();
});
```

These examples introduce navigation, role-based locators, interactions, and
web-first assertions.

### 2. Browser, context, and page lifecycle

`tests/01_PlayWright_Basics/03_normal_pw.ts` shows the lower-level Playwright
API: launch Chromium, create a browser context and page, navigate, read the
page title, then close resources in reverse order.

```ts
import { chromium, type Browser, type BrowserContext } from 'playwright';

async function run() {
  const browser: Browser = await chromium.launch({ headless: false });
  const context: BrowserContext = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://example.com');
  console.log('Title:', await page.title());

  await page.close();
  await context.close();
  await browser.close();
}

run();
```

The hierarchy is **browser → context → page**. A context represents an
isolated browser session; pages in different contexts do not share session
state. Close resources when finished.

### 3. Isolating multiple users

`tests/01_PlayWright_Basics/02_multiple_context.ts` creates separate contexts
for an admin and a viewer, each with its own page. This is a starting point for
testing multiple users independently in one browser process:

```ts
const browser = await chromium.launch({ headless: false });

const adminContext = await browser.newContext();
const adminPage = await adminContext.newPage();
await adminPage.goto('https://app.vwo.com/login');

const viewerContext = await browser.newContext();
const viewerPage = await viewerContext.newPage();
await viewerPage.goto('https://app.vwo.com/login');

await adminContext.close();
await viewerContext.close();
await browser.close();
```

Each user context can have its own cookies, local storage, and pages. The
example demonstrates context setup and cleanup; it does not perform login
assertions.

### 4. A navigation test

`tests/01_PlayWright_Basics/04_tta-verify.spec.ts` demonstrates a small
Playwright Test that navigates to `https://sdet.live/`. Add an assertion with
`expect` to verify the behavior you want the test to guarantee.

### 5. Browser contexts and viewport configuration

`tests/04_BCP_BrowserContextPage/09_TTA_Cart_FullHD_iPhone.spec.ts`
demonstrates custom browser contexts for a Full HD desktop viewport and an
iPhone-style mobile viewport. The desktop example sets the viewport, locale,
timezone, geolocation, and permissions. The mobile example sets a phone
viewport, user agent, device scale factor, touch support, and mobile emulation.

### 6. Locator commands and navigation options

`tests/05_Locator_Commands/10_TC_Navigation.spec.ts` demonstrates navigation
with a custom timeout, load-state wait, and referrer header. It navigates to a
page containing multiple elements and provides a starting point for locator and
filter examples.

### 7. Test annotations

The files in `tests/02_Test_Annotations/` demonstrate Playwright annotations,
including `test.skip()`, `test.fixme()`, `test.slow()`, browser-name checks,
and `test.describe()` grouping.

### 8. A generated cart login flow

`tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts` demonstrates
interacting with the cart login form using locators, clicks, double-clicks,
keyboard input, and text entry. It checks that an invalid login displays an
error message, then tries a second set of credentials.

The annotation and browser-context examples demonstrate test lifecycle and
configuration patterns. `08_BCP_Example.spec.ts` is a standalone browser
launch example that calls `run()` directly; files that should be discovered by
the Playwright test runner must contain a `test(...)` block.

### 9. Capturing a VWO login error

`tests/05_Locator_Commands/11_Project_VWO.spec.ts` opens the VWO login page,
submits sample credentials, and reads the resulting notification text. The
test logs the message; its example assertion is currently commented out.
Because this test interacts with a live external site, it requires network
access and may be affected by changes to that site.

### 10. Validating the Wingify free-trial form

`tests/05_Locator_Commands/12_Project2_Wingify.spec.ts` opens the Wingify
free-trial page, enters an invalid email address, checks the marketing and GDPR
consent boxes, and submits the form. It verifies the displayed email validation
message with a web-first assertion. The test uses a live external site, so it
requires network access and may be affected by changes to that site.

## Project layout

```text
playwright.config.ts
tests/
  01_PlayWright_Basics/
    01_example.spec.ts
    02_multiple_context.ts
    03_normal_pw.ts
    04_tta-verify.spec.ts
  02_Test_Annotations/
    06_TTA_Annotations.spec.ts
    07_TTA_Describe.spec.ts
  03_Playwright_Codegen/
    05_TTA_Cart_Codegen.spec.ts
  04_BCP_BrowserContextPage/
    08_BCP_Example.spec.ts
    09_TTA_Cart_FullHD_iPhone.spec.ts
  05_Locator_Commands/
    10_TC_Navigation.spec.ts
    11_Project_VWO.spec.ts
    12_Project2_Wingify.spec.ts
```

The configuration sets `tests` as the test directory, runs Chromium by
default, writes an HTML report, and collects a trace on the first retry.
Firefox, WebKit, and mobile device projects are shown as commented examples
in `playwright.config.ts`.
