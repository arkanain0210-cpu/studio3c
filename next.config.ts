/** @type {import('next').NextConfig} */
const nextConfig = {
  // 팀 내부 교육자료(콘텐츠의 설계도): public/content-map/index.html 을 /content-map 주소로 연다
  // 영상·이미지는 아직 원래 서버에 있다. 다른 도메인에서 직접 불러오면 그 서버가 막아서,
  // 이 사이트 주소를 거쳐 받아오게 한다(같은 출처로 보이게).
  async rewrites() {
    const ORIG = process.env.CONTENT_MAP_MEDIA_ORIGIN ?? 'https://answer-kr-production.up.railway.app';
    return [
      { source: '/content-map', destination: '/content-map/index.html' },
      { source: '/content-map/media/:path*', destination: `${ORIG}/api/content-media/:path*` },
      { source: '/content-map/content_reference_web/:path*', destination: `${ORIG}/content-map/content_reference_web/:path*` },
      { source: '/content-map/script-thumbnails/:path*', destination: `${ORIG}/content-map/script-thumbnails/:path*` },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        port: '',
        pathname: '/vi/**',
      },
    ],
  },
};

export default nextConfig;