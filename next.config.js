module.exports = {
  reactStrictMode: true,
  async headers() {
    return [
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
