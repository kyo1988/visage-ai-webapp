module.exports = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:[a-z0-9-]+\\.)+vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }]
      },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }]
      }
    ];
  },
  images: {
    domains: [
      "example.com", 
      "cdn.example.jp", 
      "thumbnail.image.rakuten.co.jp", 
      "image.rakuten.co.jp",
      "images.unsplash.com"
    ]
  },
  experimental: {
    serverComponentsExternalPackages: ['firebase-admin']
  }
};
