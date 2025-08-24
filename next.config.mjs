import createMDX from '@next/mdx'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // Configuration for static export to cPanel
  output: 'export',
  trailingSlash: true,
  swcMinify: true,
  images: {
    unoptimized: true, // Required for static export
    domains: [],
  },
  // Ensure all routes are pre-rendered at build time
  generateBuildId: () => 'build',
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeHighlight],
  },
})

export default withMDX(nextConfig)