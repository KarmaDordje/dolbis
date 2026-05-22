import { test, expect } from '@playwright/test';

const pages = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Offer', path: '/offer' },
  { name: 'Projects', path: '/projects' },
  { name: 'Fuel', path: '/fuel' },
  { name: 'Contact', path: '/contact' },
  { name: 'FAQ', path: '/faq' },
];

for (const page of pages) {
  test(`Visual check - ${page.name}`, async ({ page: playwrightPage }) => {
    await playwrightPage.goto(page.path);
    // Wait for the page to be fully loaded and animations to settle
    await playwrightPage.waitForLoadState('networkidle');
    await playwrightPage.waitForTimeout(2000); 
    
    // Take a full-page screenshot
    await playwrightPage.screenshot({ 
      path: `test-results/screenshots/${page.name}-${test.info().project.name}.png`,
      fullPage: true 
    });
    
    // Simple assertion to ensure page is loaded
    await expect(playwrightPage).not.toHaveTitle(/404/);
  });
}
