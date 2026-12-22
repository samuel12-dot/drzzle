import type {NextConfig} from 'next';

// Development and production builds must not overwrite each other's generated files.
const nextConfig:NextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
};
export default nextConfig;
