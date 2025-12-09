/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            prettier: false,
            svgo: true,
            svgoConfig: {
              plugins: [
                {
                  name: "preset-default",
                  params: {
                    overrides: { removeViewBox: false },
                  },
                },
              ],
            },
            titleProp: true,
          },
        },
      ],
    });
    return config;
  },
  pageExtensions: ["mdx", "md", "jsx", "js", "tsx", "ts"],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fitworks-staging.s3.us-east-2.amazonaws.com",
        pathname: "/**", 
      },
    ],
  },
};

export default nextConfig;
