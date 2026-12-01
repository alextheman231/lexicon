import type { OxlintConfig } from "oxlint";

import { oxlintConfigBase } from "@alextheman/configs/oxlint";

const baseConfig = oxlintConfigBase({
  sortObjectKeysInFiles: [
    "src/**/index.ts",
    "src/database/schema/**.ts",
    "src/utility/errors/LexiconErrorCode.ts",
  ],
});

const config: OxlintConfig = {
  extends: [baseConfig],
  rules: {
    "typescript/consistent-return": "off",
    "typescript/no-unsafe-class-instance-assignment": "off",
  },
  overrides: [
    {
      files: ["src/models/**/*.ts", "src/services/**/*.ts"],
      excludeFiles: ["src/**/helpers/**/*.ts"],
      rules: {
        "typescript/explicit-module-boundary-types": "error",
      },
    },
  ],
};

export default config;
