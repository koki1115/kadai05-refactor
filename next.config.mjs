// GitHub Pages（/kadai05-refactor/ 配下）に静的ファイルとして公開するための設定
const nextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/kadai05-refactor" : "",
  images: { unoptimized: true },
};
export default nextConfig;
