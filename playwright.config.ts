import {defineConfig, devices} from '@playwright/test';
export default defineConfig({testDir:'tests/e2e',fullyParallel:true,workers:2,use:{baseURL:'http://localhost:3010',trace:'retain-on-failure'},webServer:{command:'npm run start -- --port 3010',url:'http://localhost:3010',reuseExistingServer:!process.env.CI,timeout:120000},projects:[
  {name:'chromium',testIgnore:/(mobile|scene-3d)\.spec\.ts/,use:{browserName:'chromium',...(process.env.CI?{}:{channel:'chrome'})}},
  // Phones: the mobile menu and the consent banner, on the engines real visitors use.
  {name:'webkit-iphone',testMatch:/mobile\.spec\.ts/,use:{...devices['iPhone 14']}},
  {name:'chromium-android',testMatch:/mobile\.spec\.ts/,use:{...devices['Pixel 7']}},
  // The 3D scene drawn by the processor takes the whole machine: last, once every other test is done.
  {name:'scene-3d',testMatch:/scene-3d\.spec\.ts/,dependencies:['chromium','webkit-iphone','chromium-android'],use:{browserName:'chromium',...(process.env.CI?{}:{channel:'chrome'})}},
]});
