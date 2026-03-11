/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: process.env.NODE_ENV === "development",
  images: {
    remotePatterns: [
      {
        hostname: "vocal-nelie-andresbonelli-1d085aa1.koyeb.app"
      },
      {
        hostname: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000",
      },
      {
        hostname: "acdn.mitiendanube.com",
      },
      {
        protocol: "https",
        hostname: "fakestoreapi.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
