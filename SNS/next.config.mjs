/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {},
  serverExternalPackages: [
    '@napi-rs/canvas',
    '@napi-rs/canvas-win32-x64-msvc',
    'pdfjs-dist',
    'pdf-parse',
    'pdf2json',
  ],
};
export default nextConfig;
