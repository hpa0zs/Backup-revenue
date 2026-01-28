// PostCSS config
// Vercel: Empty (Turbopack has issues with @tailwindcss/postcss + lightningcss)
// CodeSandbox: Uses CDN (no PostCSS needed)
// NO IMPORTS - Turbopack resolves all imports even if conditional!

const config = {
  plugins: {},
};

export default config;
