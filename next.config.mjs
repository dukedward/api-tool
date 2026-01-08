/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "http://localhost:5100",
    "http://127.0.0.1:5100",
    "http://10.0.0.29:5100",
  ],
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
