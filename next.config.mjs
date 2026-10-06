/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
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
    ];
  },
};

export default nextConfig;
