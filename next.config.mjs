/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/blog/ai-diet-meal-planner", destination: "/tools/calorie-calculator", permanent: true },
      { source: "/blog/intermittent-fasting-ai-optimization", destination: "/tools/calorie-calculator", permanent: true },
      { source: "/blog/understanding-macronutrients", destination: "/tools/macro-calculator", permanent: true },
      { source: "/how-it-works", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
