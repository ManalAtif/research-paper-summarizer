function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

export default function FormattedSummary({ text }) {
  const lines = text.split('\n')

  return (
    <div className="space-y-2 text-sm leading-relaxed text-gray-800">
      {lines.map((line, index) =>
        line.trim() === '' ? (
          <div key={index} className="h-2" />
        ) : (
          <p key={index}>{renderInline(line)}</p>
        ),
      )}
    </div>
  )
}
