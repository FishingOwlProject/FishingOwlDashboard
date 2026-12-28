import type { Fish } from './fishSchema'

export const fishToFormData = (fish: Fish): FormData => {
  const formData = new FormData()

  // id goes in the URL and image is managed by the backend
  const { image_file, id: _id, image: _image, ...fishData } = fish

  formData.append('fish', JSON.stringify(fishData))

  if (image_file instanceof File) {
    formData.append('image', image_file)
  }

  return formData
}
