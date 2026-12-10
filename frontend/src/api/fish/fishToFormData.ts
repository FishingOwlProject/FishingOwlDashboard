import type { Fish } from './fishSchema'

export const fishToFormData = (fish: Fish): FormData => {
  const formData = new FormData()

  const { image_file, ...fishData } = fish

  formData.append('fish', JSON.stringify(fishData))

  if (image_file instanceof File) {
    formData.append('image', image_file)
  }

  return formData
}