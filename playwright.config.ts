import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'https://testyard.onrender.com';
const FRONTEND_BASE_URL = 'https://www.saucedemo.com';
const FRONTEND_TESTS = ['**/frontend/**/*.spec.ts', '**/frontend/**/*.test.ts'];

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    reporter: 'html',
    retries: process.env.CI ? 2 : 0,
    timeout: 30_000,
    expect: {
        timeout: 5_000,
    },
    use: {
        baseURL: BASE_URL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },
    projects: [
        {
            name: 'frontend-chromium',
            testMatch: FRONTEND_TESTS,
            use: {
                ...devices['Desktop Chrome'],
                baseURL: FRONTEND_BASE_URL,
            },
        },
        {
            name: 'frontend-firefox',
            testMatch: FRONTEND_TESTS,
            use: {
                ...devices['Desktop Firefox'],
                baseURL: FRONTEND_BASE_URL,
            },
        },
        {
            name: 'frontend-webkit',
            testMatch: FRONTEND_TESTS,
            use: {
                ...devices['Desktop Safari'],
                baseURL: FRONTEND_BASE_URL,
            },
        },
        {
            name: 'backend',
            testMatch: '**/backend/**/*.spec.ts',
            workers: 1,
            use: {
                baseURL: BASE_URL,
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
                baseURL: BASE_URL,
            },
        },
    ],
});
