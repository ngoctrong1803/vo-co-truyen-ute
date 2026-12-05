// Vite tự nạp các ảnh được thêm vào thư mục khi chạy dev hoặc build lại website.
const imageFiles = import.meta.glob('../assets/images/hoat-dong/**/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getActivityImages(folder) {
  const folderPrefix = `/hoat-dong/${folder}/`

  return Object.entries(imageFiles)
    .filter(([path]) => {
      const fileName = path.split(folderPrefix)[1]
      return fileName && !fileName.includes('/')
    })
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, 'vi'))
    .map(([, imageUrl]) => imageUrl)
}
