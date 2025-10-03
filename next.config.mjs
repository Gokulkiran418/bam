/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint:{
    ignoreDuringBuilds: true
  },
  reactStrictMode: false,
  rewrites: async () => {
    const raw = process.env.URL_API || "";
    // Normalize to origin (strip trailing /api and trailing slashes)
    const origin = raw.replace(/\/api\/?$/i, "").replace(/\/+$/g, "");
    return [
      {
        source: "/api/:path*",
        destination: `${origin}/api/:path*`,
      },
      {
        source: "/hubs/:path*",
        destination: `${origin}/hubs/:path*`,
      },
    ]
  },
  images: {
    unoptimized: true,
    remotePatterns:[
      { 
        hostname: 'localhost' 
      },
      { 
        hostname: 'api.siscoma.com.mx' 
      }
    ]
  },
  output: "standalone"
};

export default nextConfig;
