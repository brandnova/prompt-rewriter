import { useState, useEffect } from 'react'
import './App.css'
import ApiKeyInput from './components/ApiKeyInput'
import PromptInput from './components/PromptInput'
import PromptOptions from './components/PromptOptions'
import OutputDisplay from './components/OutputDisplay'
import History from './components/History'

function App() {
  const [apiKey, setApiKey] = useState('')
  const [userPrompt, setUserPrompt] = useState('')
  const [modelType, setModelType] = useState('general')
  const [optimizationGoal, setOptimizationGoal] = useState('clarity')
  const [outputFormat, setOutputFormat] = useState('paragraphs')
  const [rewrittenPrompt, setRewrittenPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    const savedKey = localStorage.getItem('aiApiKey')
    if (savedKey) {
      setApiKey(savedKey)
    }

    const savedHistory = localStorage.getItem('promptHistory')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error('Failed to parse history:', e)
      }
    }
  }, [])

  const saveApiKey = (key) => {
    setApiKey(key)
    localStorage.setItem('aiApiKey', key)
  }

  const saveToHistory = (original, rewritten, options) => {
    const newEntry = {
      id: Date.now(),
      original,
      rewritten,
      options,
      timestamp: new Date().toISOString()
    }

    const updatedHistory = [newEntry, ...history].slice(0, 10)
    setHistory(updatedHistory)
    localStorage.setItem('promptHistory', JSON.stringify(updatedHistory))
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('promptHistory')
  }

  const loadFromHistory = (entry) => {
    setUserPrompt(entry.original)
    setRewrittenPrompt(entry.rewritten)
    setModelType(entry.options.modelType)
    setOptimizationGoal(entry.options.optimizationGoal)
    setOutputFormat(entry.options.outputFormat)
  }

  const constructAIPrompt = () => {
    return `Rewrite the following AI prompt so it is:
- Clear
- Specific
- Easy for an AI to follow
- Structured using the requested format

Rules:
- Do NOT change the user's intent
- Do NOT add new features or assumptions
- Preserve constraints and requirements
- Use the selected model type and optimization goal as guidance

Target model type: ${modelType}
Optimization goal: ${optimizationGoal}
Output format: ${outputFormat}

Original prompt:
"""
${userPrompt}
"""

Please provide only the rewritten prompt without any additional explanation or commentary.`
  }

  const handleSubmit = async () => {
    if (!apiKey.trim()) {
      setError('Please enter your API key first')
      return
    }

    if (!userPrompt.trim()) {
      setError('Please enter a prompt to rewrite')
      return
    }

    setLoading(true)
    setError('')
    setRewrittenPrompt('')

    try {
      const aiPrompt = constructAIPrompt()

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 4096,
          messages: [{
            role: 'user',
            content: aiPrompt
          }]
        })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error?.message || `API error: ${response.status}`)
      }

      const data = await response.json()
      const rewritten = data.content[0].text

      setRewrittenPrompt(rewritten)
      saveToHistory(userPrompt, rewritten, {
        modelType,
        optimizationGoal,
        outputFormat
      })
    } catch (err) {
      setError(err.message || 'Failed to rewrite prompt. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Prompt Rewriter</h1>
        <p className="subtitle">Transform your prompts into clear, effective instructions</p>
      </header>

      <div className="app-container">
        <div className="main-content">
          <ApiKeyInput apiKey={apiKey} onSave={saveApiKey} />

          <PromptInput
            value={userPrompt}
            onChange={setUserPrompt}
            disabled={loading}
          />

          <PromptOptions
            modelType={modelType}
            optimizationGoal={optimizationGoal}
            outputFormat={outputFormat}
            onModelTypeChange={setModelType}
            onOptimizationGoalChange={setOptimizationGoal}
            onOutputFormatChange={setOutputFormat}
            disabled={loading}
          />

          <button
            className="submit-button"
            onClick={handleSubmit}
            disabled={loading || !userPrompt.trim()}
          >
            {loading ? 'Rewriting...' : 'Rewrite Prompt'}
          </button>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {rewrittenPrompt && (
            <OutputDisplay prompt={rewrittenPrompt} />
          )}
        </div>

        <History
          history={history}
          onLoad={loadFromHistory}
          onClear={clearHistory}
        />
      </div>
    </div>
  )
}

export default App
