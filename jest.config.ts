import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "@happy-dom/jest-environment",
  roots: ["<rootDir>/src"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          jsx: "react-jsx",
        },
      },
    ],
  },
};

export default config;
