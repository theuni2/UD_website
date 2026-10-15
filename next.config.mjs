const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/profile_building',
        destination: '/profile-building',
        permanent: true,
      },
      {
        source: '/master_prep',
        destination: '/masters-admissions',
        permanent: true,
      },
      {
        source: '/academix_prep',
        destination: '/academic-prep',
        permanent: true,
      },
      {
        source: '/psychometric-test',
        destination: '/psychometric',
        permanent: true,
      },
      {
        source: '/research',
        destination: '/research-accelerator',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
