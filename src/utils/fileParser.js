import mammoth from 'mammoth'
import * as pdfjsLib from 'pdfjs-dist'


import pdfjsWorker from 'pdfjs-dist/build/pdf.worker?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker

  

const SUPPORTED_EXTENSIONS = ['.txt', '.pdf', '.docx']

export function getFileExtension(filename) {
  const lower = filename.toLowerCase()
  const dotIndex = lower.lastIndexOf('.')
  return dotIndex >= 0 ? lower.slice(dotIndex) : ''
}

export function isSupportedFile(filename) {
  return SUPPORTED_EXTENSIONS.includes(getFileExtension(filename))
}

function readTxtFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (event) => resolve(event.target?.result ?? '')
    reader.onerror = () => reject(new Error('Failed to read text file.'))
    reader.readAsText(file)
  })
}

async function readPdfFile(file) {
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const pageTexts = []

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum)
    const content = await page.getTextContent()
    const text = content.items.map((item) => item.str).join(' ')
    pageTexts.push(text)
  }

  return pageTexts.join('\n\n')
}

async function readDocxFile(file) {
  const arrayBuffer = await file.arrayBuffer()
  const result = await mammoth.extractRawText({ arrayBuffer })
  return result.value
}

export async function extractTextFromFile(file) {
  const extension = getFileExtension(file.name)

  switch (extension) {
    case '.txt':
      return readTxtFile(file)
    case '.pdf':
      return readPdfFile(file)
    case '.docx':
      return readDocxFile(file)
    default:
      throw new Error(
        'Unsupported file type. Please upload a .txt, .pdf, or .docx file.',
      )
  }
}
