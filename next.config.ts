import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  output: undefined,
  images: {
    unoptimized: true,
  },
  basePath: "",
  assetPrefix: "",
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);