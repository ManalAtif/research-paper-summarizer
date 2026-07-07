const MAX_WORDS = 40000

export function preprocessText(text) {
  let processed = text.trim()

  processed = processed.replace(/[ \t]+/g, ' ')
  processed = processed
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
  processed = processed.replace(/\n{3,}/g, '\n\n')

  processed = processed.replace(/[-–—]{2,}/g, ' ')
  processed = processed.replace(/[~^`|\\◆◇■□●○★☆►▪▫]+/g, ' ')
  processed = processed.replace(/[^\w\s.,;:!?()'"%-\[\]{}@/#&+=\n\u00C0-\u024F]/g, ' ')

  processed = processed.replace(/[ \t]+/g, ' ')
  processed = processed.replace(/\n{3,}/g, '\n\n').trim()

  const words = processed.split(/\s+/).filter(Boolean)

  if (words.length > MAX_WORDS) {
    processed =
      words.slice(0, MAX_WORDS).join(' ') +
      '\n\n[Note: Input was truncated to 40000 words to stay within processing limits.]'
  }

  return processed
}
