/// <reference types="vite/client" />

/**
 * Image Resolver Utility
 * Uses Vite's compile-time assets globbing to resolve static paths
 * of the pattern "/src/assets/images/*" into their compiled and hashed production URLs.
 */

// Gather all images from the assets folder eagerly
const imageModules = import.meta.glob('/src/assets/images/**/*.{png,jpg,jpeg,webp,avif}', { eager: true });

/**
 * Resolves a virtual path like "/src/assets/images/my_image.png"
 * to its actual hashed and output URL in production, or keeps it intact in development.
 */
export function getResolvedImageUrl(path: string | undefined): string {
  if (!path) return '';
  
  // Clean up any double slashes or edge cases
  const cleanPath = path.trim();
  
  // Check in globbed modules
  const resolved = imageModules[cleanPath] as { default: string } | undefined;
  if (resolved) {
    return resolved.default;
  }
  
  // Return original if not found
  return cleanPath;
}
