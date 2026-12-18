/// <reference types="vite/client" />

// Images imported with vite-imagetools query strings (for example ?w=400;800&as=srcset)
declare module "*&as=srcset" {
  const srcset: string
  export default srcset
}

declare module "*&format=webp" {
  const src: string
  export default src
}
