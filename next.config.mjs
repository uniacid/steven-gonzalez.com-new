import createMDX from '@next/mdx'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  experimental: {
    // Enable React 19 compatibility
    ppr: false,
    reactCompiler: false,
    // Improve stability with React 19
    optimizePackageImports: ['react', 'react-dom'],
  },
  // Fix workUnitAsyncStorage issues
  serverExternalPackages: [],
  // Add webpack config to handle potential module resolution issues
  webpack: (config, { isServer }) => {
    // Fix potential module resolution issues
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    return config
  },
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeHighlight],
  },
})

export default withMDX(nextConfig)