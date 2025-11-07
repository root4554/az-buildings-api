/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  transform: { '^.+\\.(t|j)sx?$': ['ts-jest', { useESM: true }] },
  moduleFileExtensions: ['ts', 'js', 'json'],
  roots: ['<rootDir>/tests'],
  // Ignore route tests not maintained currently
  testPathIgnorePatterns: ['/material.*Routes\\.test\\.ts$'],
  collectCoverageFrom: ['src/**/*.{ts,js}', '!src/interface/http/server.ts'],
  coverageDirectory: 'coverage'
};
