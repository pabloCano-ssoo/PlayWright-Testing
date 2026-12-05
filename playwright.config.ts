import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      testMatch: ['**/frontend/**/*.spec.ts', '**/frontend/**/*.test.ts'],
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      testMatch: ['**/frontend/**/*.spec.ts', '**/frontend/**/*.test.ts'],
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      testMatch: ['**/frontend/**/*.spec.ts', '**/frontend/**/*.test.ts'],
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'backend',
      testMatch: '**/backend/**/*.spec.ts',
      use: {
        baseURL: 'https://testyard.onrender.com',
        extraHTTPHeaders: {
          'X-Sandbox': 'uzex42yg4',
        },
      },
    },
    {
      name: 'integration',
      testMatch: '**/integration/**/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: "",
      },
    },
  ]
})
