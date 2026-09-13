import type { NextConfig } from "next";
import { RESUME_DOWNLOAD_URL } from './lib/resume';

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: '/resume',
      destination: RESUME_DOWNLOAD_URL,
      permanent: false,
    }];
  },
};

export default nextConfig;
