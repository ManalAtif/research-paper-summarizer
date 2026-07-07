import { useRef, useState } from 'react'
import { summarizePaper } from './api/summarize'
import FormattedSummary from './components/FormattedSummary'
import { extractTextFromFile, isSupportedFile } from './utils/fileParser'

const SUMMARY_TYPES = [
  'Brief Summary',
  'Detailed Summary',
  'Section-wise Breakdown',
]

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600"
        role="status"
        aria-label="Loading"
      />
      <p className="text-sm text-gray-500">Generating summary…</p>
    </div>
  )
}

function countWords(text) {
  const trimmed = text.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
}

export default function App() {
  const fileInputRef = useRef(null)
  const [paperText, setPaperText] = useState('')
  const [summaryType, setSummaryType] = useState(SUMMARY_TYPES[0])
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isReadingFile, setIsReadingFile] = useState(false)
  const [inputError, setInputError] = useState('')
  const [outputError, setOutputError] = useState('')
  const [summaryMeta, setSummaryMeta] = useState(null)
  const [copied, setCopied] = useState(false)

  const wordCount = countWords(paperText)
  const charCount = paperText.length

  const handleClear = () => {
    setPaperText('')
    setSummary('')
    setInputError('')
    setOutputError('')
    setSummaryMeta(null)
    setCopied(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!isSupportedFile(file.name)) {
      setInputError(
        'Unsupported file type. Please upload a .txt, .pdf, or .docx file.',
      )
      event.target.value = ''
      return
    }

    setIsReadingFile(true)
    setInputError('')
    setSummary('')
    setOutputError('')
    setSummaryMeta(null)

    try {
      const text = await extractTextFromFile(file)
      setPaperText(text)
    } catch (err) {
      setInputError(
        err.message ||
          'Unsupported file type. Please upload a .txt, .pdf, or .docx file.',
      )
    } finally {
      setIsReadingFile(false)
      event.target.value = ''
    }
  }

  const isBusy = isLoading || isReadingFile

  const handleCopy = async () => {
    if (!summary) return
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSummarize = async () => {
    if (!paperText.trim()) {
      setInputError('Please enter research paper text.')
      setSummary('')
      setOutputError('')
      setSummaryMeta(null)
      return
    }

    setInputError('')
    setOutputError('')
    setSummary('')
    setSummaryMeta(null)
    setCopied(false)
    setIsLoading(true)

    try {
      const result = await summarizePaper(paperText, summaryType)
      setSummary(result)
      setSummaryMeta({ type: summaryType, generatedAt: new Date() })
    } catch {
      setOutputError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <header className="mb-6 text-center sm:mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
            Research Paper Summarization Agent
          </h1>
          <p className="mt-2 px-2 text-sm text-gray-600 sm:text-base">
            Paste your abstract or full text and get an AI-powered summary
          </p>
        </header>

        <main className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200 sm:rounded-2xl sm:p-6 md:p-8">
          <div className="space-y-5 sm:space-y-6">
            <div>
              <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <label
                  htmlFor="paper-text"
                  className="text-sm font-medium text-gray-700"
                >
                  Research Paper Text
                </label>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.pdf,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isBusy}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    Upload File (.txt, .pdf, .docx)
                  </button>
                </div>
              </div>
              {isReadingFile && (
                <p className="mb-2 text-xs text-indigo-600">Reading file…</p>
              )}
              <textarea
                id="paper-text"
                rows={8}
                value={paperText}
                onChange={(e) => {
                  setPaperText(e.target.value)
                  if (inputError) setInputError('')
                }}
                placeholder="Paste your research paper abstract or full text here…"
                className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:px-4 sm:text-base"
              />
              <p className="mt-2 text-xs text-gray-500">
                Words: {wordCount} · Characters: {charCount}
              </p>
            </div>

            <div>
              <label
                htmlFor="summary-type"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Summary Type
              </label>
              <select
                id="summary-type"
                value={summaryType}
                onChange={(e) => setSummaryType(e.target.value)}
                disabled={isBusy}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:text-base"
              >
                {SUMMARY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {inputError && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
                {inputError}
              </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleSummarize}
                disabled={isBusy}
                className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isLoading ? 'Summarizing…' : 'Summarize'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={isBusy}
                className="w-full rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                Clear
              </button>
            </div>
          </div>

          <section className="mt-6 border-t border-gray-200 pt-6 sm:mt-8 sm:pt-8">
            <h2 className="mb-3 text-base font-semibold text-gray-900 sm:mb-4 sm:text-lg">
              Summary Output
            </h2>

            {summaryMeta && !isLoading && (
              <p className="mb-3 text-xs text-gray-500">
                Summary Type: {summaryMeta.type} | Generated just now
              </p>
            )}

            {isLoading ? (
              <LoadingSpinner />
            ) : outputError ? (
              <div className="rounded-lg bg-red-50 px-4 py-8 text-center ring-1 ring-red-200 sm:px-5">
                <p className="text-sm text-red-700">{outputError}</p>
              </div>
            ) : summary ? (
              <>
                <div className="max-h-80 overflow-y-auto rounded-lg bg-blue-50 px-4 py-4 ring-1 ring-blue-100 sm:max-h-96 sm:px-5 md:max-h-[28rem]">
                  <FormattedSummary text={summary} />
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-3 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
                >
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
              </>
            ) : (
              <div className="rounded-lg border-2 border-dashed border-gray-200 px-4 py-10 text-center sm:px-5 sm:py-12">
                <p className="text-sm text-gray-400">
                  Your summary will appear here after you click Summarize
                </p>
              </div>
            )}
          </section>
        </main>

        <section className="mt-6 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200 sm:mt-8 sm:rounded-2xl sm:p-6 md:p-8">
          <h2 className="text-base font-semibold text-gray-900 sm:text-lg">About</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
            This AI agent uses Large Language Models to automatically generate
            structured summaries of research papers. It supports brief, detailed,
            and section-wise summarization.
          </p>
        </section>

        <footer className="mt-6 pb-6 text-center text-xs text-gray-400 sm:pb-10">
          Research Paper Summarization Agent · Powered by AI
        </footer>
      </div>
    </div>
  )
}
