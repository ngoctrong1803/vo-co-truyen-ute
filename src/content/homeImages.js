const bannerFiles = import.meta.glob('../assets/images/trang-chu/anh-bia/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const homeBannerImages = Object.entries(bannerFiles)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, 'vi'))
  .map(([, imageUrl]) => imageUrl)
