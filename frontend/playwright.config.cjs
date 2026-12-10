module.exports = {
  testDir: "./tests",

  use: {
    baseURL: "http://localhost:5173",
    browserName: "chromium",
    headless: true,
  },

  webServer: [
    {
      command: `node -e "require('dotenv').config({path:'.env.test'}); require('./src/app').listen(5000)"`,
      cwd: "../backend",
      url: "http://localhost:5000/api/health",
      reuseExistingServer: false,
      timeout: 30000,
    },
    {
      command: "npm run dev -- --host 127.0.0.1",
      url: "http://127.0.0.1:5173",
      reuseExistingServer: !process.env.CI,
      timeout: 30000,
    },
  ],
};
