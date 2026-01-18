/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', 'agentic-cae2eb68.vercel.app']
    }
  }
};

export default nextConfig;
