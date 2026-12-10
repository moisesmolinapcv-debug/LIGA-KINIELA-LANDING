/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Solo estos orígenes pasan por el optimizador (banners del admin en Supabase y escudos oficiales).
    // Cualquier otro host se muestra con su archivo original (ver HeroBillboardSlider y Crest).
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'ligakiniela.com' },
    ],
    formats: ['image/webp'],
    // Solo los anchos reales de los banners (móvil/escritorio) y escudos: evita multiplicar variantes en caché.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [64, 96],
    // Los orígenes responden no-cache; 31 días evita re-transformar las mismas imágenes cada 24 h.
    minimumCacheTTL: 2678400,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
