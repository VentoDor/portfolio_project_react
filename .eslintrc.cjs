
module.exports = {
  root: true,
  extends: ["next/core-web-vitals"],
  plugins: ["testing-library"],
  rules: { "react/react-in-jsx-scope": "off" },
  overrides: [
    { files: ["**/*.test.tsx", "**/*.test.ts"], extends: ["plugin:testing-library/react"] }
  ]
};
