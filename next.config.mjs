/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "smartglobalasset.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig;
