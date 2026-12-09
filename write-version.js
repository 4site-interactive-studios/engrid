"use strict";

const fs = require("fs");

const lerna = require("./lerna.json");

fs.writeFileSync(
  "./packages/scripts/src/version.ts",
  `export const AppVersion = "${lerna.version}";`
);

// The styles version as a CSS custom property, so the scripts can tell which
// engrid-styles version the theme compiled (window.EngridStylesVersion).
fs.writeFileSync(
  "./packages/styles/src/_engrid-version.scss",
  `:root {\n  --engrid-styles-version: "${lerna.version}";\n}\n`
);
