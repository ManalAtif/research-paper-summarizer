# Research Paper Summarizer

An AI-powered web application that automatically summarizes research papers using Google's Gemini API. Upload your research papers in PDF, DOCX, or TXT format and get intelligent summaries in multiple formats.

# https://research-paper-summarizer-rose.vercel.app/

## Features

✨ **Multiple Summarization Formats:**
- **Brief Summary** - Concise overview (under 150 words) covering objective, methodology, and key findings
- **Detailed Summary** - Comprehensive analysis including background, motivation, methodology, results, and conclusions
- **Section-wise Breakdown** - Structured summary with Objective, Methodology, Key Findings, and Contributions sections

📄 **File Support:**
- PDF (.pdf) - Extracts text from PDF documents
- Word Documents (.docx) - Parses DOCX files
- Text Files (.txt) - Direct text input
- Drag-and-drop file upload support

🎨 **User-Friendly Interface:**
- Clean, modern UI built with React and Tailwind CSS
- Real-time word and character count
- Copy-to-clipboard functionality
- Loading indicators and error handling
- Responsive design

⚡ **Performance:**
- Built with Vite for fast development and optimized builds
- Efficient file parsing for large documents

## Tech Stack

- **Frontend Framework:** React 19.2.7
- **Build Tool:** Vite 8.0.12
- **Styling:** Tailwind CSS 4.3.0
- **AI/ML:** Google Gemini API (gemini-flash-latest model)
- **File Parsing:** 
  - pdf-js-dist 6.0.227 (PDF support)
  - Mammoth 1.12.0 (DOCX support)
- **HTTP Client:** Axios 1.17.0
- **Development:** TypeScript, React Plugin for Vite

## Installation

### Prerequisites
- Node.js 16+ and npm
- Google Gemini API key ([Get it here](https://makersuite.google.com/app/apikey))

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/research-paper-summarizer.git
   cd research-paper-summarizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

## Usage

1. **Upload a Paper:**
   - Click the file upload area or drag and drop a PDF, DOCX, or TXT file
   - Wait for the file to be processed

2. **Select Summary Type:**
   - Choose from Brief Summary, Detailed Summary, or Section-wise Breakdown
   - Each provides different levels of detail

3. **Generate Summary:**
   - Click the "Summarize Paper" button
   - Wait for the AI to process and generate the summary

4. **View & Copy Results:**
   - View the formatted summary in the output panel
   - Click "Copy Summary" to copy to clipboard
   - Clear and start over with a new paper

## Project Structure

```
research-paper-summarizer/
├── src/
│   ├── components/
│   │   └── FormattedSummary.jsx      # Summary display component
│   ├── utils/
│   │   ├── fileParser.js            # File extraction logic
│   │   └── preprocessor.js          # Text preprocessing
│   ├── api/
│   │   └── summarize.js             # Gemini API integration
│   ├── App.jsx                      # Main app component
│   ├── index.css                    # Global styles
│   └── main.jsx                     # React entry point
├── public/                          # Static assets
├── index.html                       # HTML template
├── package.json                     # Project dependencies
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind configuration
└── README.md                        # This file
```

## Environment Variables

Create a `.env` file in the project root with the following:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## How It Works

1. **File Upload:** Users upload a research paper in supported format
2. **Text Extraction:** The app extracts text from PDF/DOCX/TXT files
3. **Text Preprocessing:** Text is cleaned and prepared for summarization
4. **API Request:** Text is sent to Google Gemini API with a specialized prompt
5. **Summary Generation:** Gemini returns an AI-generated summary
6. **Display:** Summary is formatted and displayed to the user

## Supported File Formats

| Format | Extension | Support |
|--------|-----------|---------|
| PDF    | .pdf      | ✅ Full support |
| Word   | .docx     | ✅ Full support |
| Text   | .txt      | ✅ Full support |

Maximum file size depends on Gemini API limits.

## Error Handling

The app includes comprehensive error handling for:
- Unsupported file types
- File parsing errors
- API failures
- Network issues
- Validation errors

Error messages are displayed clearly in the UI to guide users.

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- Support for more file formats (LaTeX, Markdown)
- Multiple language support
- Summary export to PDF/DOCX
- API response caching
- User authentication for API key management
- Batch processing of multiple papers
- Custom summary length control

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Include detailed error messages when reporting bugs

## Disclaimer

This tool uses Google's Gemini API for summarization. Ensure you comply with:
- Google's Terms of Service for API usage
- Your institution's policies regarding AI usage
- Proper attribution when using generated summaries

---

**Made with ❤️ for academic research**
