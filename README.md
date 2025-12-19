# AI Prompt Rewriter

A client-only web application that transforms user-written AI prompts into clearer, more structured, and more effective prompts without changing the original intent.

## Features

- **Prompt Rewriting**: Uses AI to enhance prompt clarity and structure
- **Customizable Options**: Choose target model type, optimization goal, and output format
- **History Management**: Saves last 10 rewritten prompts in browser localStorage
- **BYOK (Bring Your Own Key)**: Uses your Anthropic API key, stored securely in your browser
- **Fully Client-Side**: No backend, no server, everything runs in your browser

## How to Run Locally

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- An Anthropic API key (get one at https://console.anthropic.com/)

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (usually http://localhost:5173)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## How to Use

1. **Enter Your API Key**: On first launch, paste your Anthropic API key. It will be stored locally in your browser.

2. **Write Your Prompt**: Enter the prompt you want to improve in the large text area.

3. **Choose Options**:
   - **Target Model Type**: General chat, Code generation, or Image generation
   - **Optimization Goal**: Clarity, Strictness, or Creativity
   - **Output Format**: Paragraphs, Bullet points, or Step-by-step

4. **Rewrite**: Click the "Rewrite Prompt" button and wait for the AI to process your prompt.

5. **Use the Result**: Copy the rewritten prompt or toggle "Use as System Prompt" for future reference.

6. **Access History**: View your last 10 rewrites in the sidebar and click any to reload it.

## Privacy & Security

- Your API key is stored only in your browser's localStorage
- The key is never sent anywhere except directly to Anthropic's API
- No data is sent to any other server
- History is stored locally on your device

## Technology Stack

- React 18 with JSX
- Vite for development and building
- Anthropic Claude API for prompt rewriting
- Client-side localStorage for persistence
- Pure CSS for styling (no framework)

## Project Structure

```
src/
├── App.jsx                    # Main application component
├── App.css                    # Application styles
├── components/
│   ├── ApiKeyInput.jsx       # API key management
│   ├── PromptInput.jsx       # Prompt input textarea
│   ├── PromptOptions.jsx     # Optimization options
│   ├── OutputDisplay.jsx     # Rewritten prompt display
│   └── History.jsx           # History sidebar
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```
