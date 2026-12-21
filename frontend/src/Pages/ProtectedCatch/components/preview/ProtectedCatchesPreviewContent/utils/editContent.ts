export const editContent = (content: string): string[] => {
  return content
    .trim()
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}
