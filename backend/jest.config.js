module.exports = {
  testEnvironment: "node",
  setupFiles: ["./tests/setupEnv.js"],
  setupFilesAfterEnv: ["./tests/setupDatabase.js"],
  testMatch: ["**/tests/**/*.test.js"],
};
