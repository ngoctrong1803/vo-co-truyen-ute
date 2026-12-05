const imageFiles = import.meta.glob('../assets/images/lo-trinh-tap-luyen/**/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getTrainingImages(folder) {
  const folderPrefix = `/lo-trinh-tap-luyen/${folder}/`

  return Object.entries(imageFiles)
    .filter(([path]) => {
      const fileName = path.split(folderPrefix)[1]
      return fileName && !fileName.includes('/')
    })
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, 'vi'))
    .map(([, imageUrl]) => imageUrl)
}
