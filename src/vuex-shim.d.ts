// Type declaration shim for vuex
// Fixes TypeScript error where vuex package.json exports field doesn't include types
declare module 'vuex' {
  export * from 'vuex/types/index'
}
