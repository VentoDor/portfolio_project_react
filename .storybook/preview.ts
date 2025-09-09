
import type { Preview } from "@storybook/react";
import "../src/shared/styles/globals.scss";
const preview: Preview = { parameters: { actions: { argTypesRegex: "^on[A-Z].*" } } };
export default preview;
