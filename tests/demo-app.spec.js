// Dynamic Base for Playwright Demo Tests
const { test, expect } = require('@playwright/test');

const BASE_URL = "https://animated-gingersnap-8cf7f2.netlify.app/";

// Column XPaths
const COLUMNS = {
  webToDo: '/html/body/div[1]/div/div[2]/main/div/div/div[1]',
  webInProgress: '/html/body/div[1]/div/div[2]/main/div/div/div[2]',
  mobileToDo: '/html/body/div[1]/div/div[2]/main/div/div/div[1]',
  mobileInProgress: '/html/body/div[1]/div/div[2]/main/div/div/div[2]',
  mobileDone: '/html/body/div[1]/div/div[2]/main/div/div/div[4]',
};

// Task card XPaths (titles)
const TASK_CARDS = {
  implementAuth: '/html/body/div[1]/div/div[2]/main/div/div/div[1]/div/div[1]',
  fixNavBug: '/html/body/div[1]/div/div[2]/main/div/div/div[1]/div/div[2]',
  designSystem: '/html/body/div[1]/div/div[2]/main/div/div/div[2]/div/div[1]',
  pushNotification: '/html/body/div[1]/div/div[2]/main/div/div/div[1]/div/div[1]',
  offlineMode: '/html/body/div[1]/div/div[2]/main/div/div/div[2]/div/div/h3', // title only
  appIconDesign: '/html/body/div[1]/div/div[2]/main/div/div/div[4]/div/div/div[1]',
};

// Tag container XPaths (parents of spans)
const TAG_CONTAINERS = {
  implementAuth: TASK_CARDS.implementAuth,
  fixNavBug: TASK_CARDS.fixNavBug,
  designSystem: TASK_CARDS.designSystem,
  pushNotification: TASK_CARDS.pushNotification,
  offlineMode: '/html/body/div[1]/div/div[2]/main/div/div/div[2]/div/div', // parent div for tags
  appIconDesign: '/html/body/div[1]/div/div[2]/main/div/div/div[4]/div/div/div[1]',
};

// Reusable login function
async function login(page) {
  await page.goto(BASE_URL);
  await page.locator('xpath=//*[@id="username"]').fill('admin');
  await page.locator('xpath=//*[@id="password"]').fill('password123');
  await page.locator('xpath=/html/body/div[1]/div/div/form/button').click();
  await expect(page).toHaveURL(BASE_URL);
}

// Run login before each test
test.beforeEach(async ({ page }) => {
  await login(page);
});

// Test Cases
const TEST_CASES = [
  {
    name: 'Test Case 1: Implement user authentication',
    navButton: 1,
    column: COLUMNS.webToDo,
    taskCard: TASK_CARDS.implementAuth,
    tagContainer: TAG_CONTAINERS.implementAuth,
    tags: ['Feature', 'High Priority'],
  },
  {
    name: 'Test Case 2: Fix navigation bug',
    navButton: 1,
    column: COLUMNS.webToDo,
    taskCard: TASK_CARDS.fixNavBug,
    tagContainer: TAG_CONTAINERS.fixNavBug,
    tags: ['Bug'],
  },
  {
    name: 'Test Case 3: Design system updates',
    navButton: 1,
    column: COLUMNS.webInProgress,
    taskCard: TASK_CARDS.designSystem,
    tagContainer: TAG_CONTAINERS.designSystem,
    tags: ['Design'],
  },
  {
    name: 'Test Case 4: Push notification system',
    navButton: 2,
    column: COLUMNS.mobileToDo,
    taskCard: TASK_CARDS.pushNotification,
    tagContainer: TAG_CONTAINERS.pushNotification,
    tags: ['Feature'],
  },
  {
    name: 'Test Case 5: Offline mode',
    navButton: 2,
    column: COLUMNS.mobileInProgress,
    taskCard: TASK_CARDS.offlineMode,
    tagContainer: TAG_CONTAINERS.offlineMode, // ✅ use parent div for tags
    tags: ['Feature', 'High Priority'],
  },
  {
    name: 'Test Case 6: App icon design',
    navButton: 2,
    column: COLUMNS.mobileDone,
    taskCard: TASK_CARDS.appIconDesign,
    tagContainer: TAG_CONTAINERS.appIconDesign,
    tags: ['Design'],
  },
];

TEST_CASES.forEach(({ name, navButton, column, taskCard, tagContainer, tags }) => {
  test(name, async ({ page }) => {
    await page.locator(`xpath=/html/body/div[1]/div/div[1]/nav/button[${navButton}]`).click();
    await expect(page.locator(`xpath=${column}`)).toBeVisible();
    await expect(page.locator(`xpath=${taskCard}`)).toBeVisible();
    for (const tag of tags) {
      await expect(page.locator(`xpath=${tagContainer}//span[text()="${tag}"]`)).toBeVisible();
    }
  });
});
