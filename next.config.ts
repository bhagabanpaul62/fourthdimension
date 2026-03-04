import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
      { protocol: "https", hostname: "thevirtualinstructor.com" },
      { protocol: "https", hostname: "your-cdn.com" },
      { protocol: "https", hostname: "img.freepik.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "www.youtube.com" },
      { protocol: "https", hostname: "youtu.be" },
      { protocol: "https", hostname: "youtube-nocookie.com" },
      { protocol: "https", hostname: "youtube.googleapis.com" },
      { protocol: "https", hostname: "youtube.gstatic.com" },
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "cdn.plyr.io" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
