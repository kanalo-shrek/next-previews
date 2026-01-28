import type { NextConfig } from "next";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { withPreviews } = require("./lib/next-previews/plugin");

const nextConfig: NextConfig = {
  /* config options here */
};

export default withPreviews(nextConfig);
