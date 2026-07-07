import axios from 'axios'
import { preprocessText } from '../utils/preprocessor'

const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent'

const SYSTEM_MESSAGE =
  'You are an AI research assistant specialized in summarizing academic papers clearly and accurately.'

function buildPrompt(text, summaryType) {
  const paperSection = `\n\n---\nRESEARCH PAPER TEXT:\n${text}\n---\n\n`

  switch (summaryType) {
    case 'Brief Summary':
      return (
        SYSTEM_MESSAGE +
        paperSection +
        'Write a brief summary of this research paper. ' +
        'Keep the summary under 150 words. ' +
        'Cover the objective, methodology, and key findings clearly and concisely. ' +
        'Use plain paragraphs — do not use section headers.'
      )

    case 'Detailed Summary':
      return (
        SYSTEM_MESSAGE +
        paperSection +
        'Write a thorough, detailed summary of this research paper. ' +
        'Cover all major aspects in well-structured paragraphs, including: ' +
        'background and motivation, objectives, methodology, key results, discussion, and conclusions. ' +
        'Be comprehensive but remain clear and readable.'
      )

    case 'Section-wise Breakdown':
      return (
        SYSTEM_MESSAGE +
        paperSection +
        'Extract and summarize the paper into exactly these four labeled sections. ' +
        'Use this exact format with bold labels:\n\n' +
        '**Objective:** [content]\n\n' +
        '**Methodology:** [content]\n\n' +
        '**Key Findings:** [content]\n\n' +
        '**Contributions:** [content]\n\n' +
        'Fill each section with relevant, accurate content drawn from the paper.'
      )

    default:
      return SYSTEM_MESSAGE + paperSection + 'Provide a clear summary of the paper.'
  }
}

export async function summarizePaper(text, summaryType) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  if (!apiKey) {
    throw new Error('Gemini API key is not configured. Add VITE_GEMINI_API_KEY to your .env file.')
  }

  const cleanedText = preprocessText(text)
  const prompt = buildPrompt(cleanedText, summaryType)

  const response = await axios.post(
    GEMINI_API_URL,
    {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': apiKey,
      },
    },
  )

  return response.data.candidates[0].content.parts[0].text
}
