/** @type {import('next').NextConfig} */

const nextConfig = {
  // 靜態輸出供 GitHub Pages / Vercel 使用
  output: "export",
  
  // 輸出目錄
  distDir: "dist",
  
  // 圖片無優化（靜態導出需要）
  images: {
    unoptimized: true,
  },
  
  // 開發指示器位置
  devIndicators: {
    position: "bottom-right",
  },
  
  // Transpile mermaid
  transpilePackages: ["mermaid"],
  
  // Turbopack 配置
  turbopack: {
    resolveAlias: {
      cytoscape: "cytoscape/dist/cytoscape.cjs.js",
    },
  },
  
  // Webpack 配置
  webpack: (config) => {
    const path = require("path");
    config.resolve.alias = {
      ...config.resolve.alias,
      cytoscape: path.resolve(
        __dirname,
        "node_modules/cytoscape/dist/cytoscape.cjs.js",
      ),
    };
    return config;
  },
};

module.exports = nextConfig;
