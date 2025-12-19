import { useState } from 'react'

function OutputDisplay({ prompt }) {
  const [copied, setCopied] = useState(false)
  const [useAsSystem, setUseAsSystem] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="output-section">
      <div className="output-header">
        <h3>Rewritten Prompt</h3>
        <div className="output-actions">
          <label className="system-prompt-toggle">
            <input
              type="checkbox"
              checked={useAsSystem}
              onChange={(e) => setUseAsSystem(e.target.checked)}
            />
            <span>Use as System Prompt</span>
          </label>
          <button onClick={handleCopy} className="copy-button">
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </button>
        </div>
      </div>
      <textarea
        value={prompt}
        readOnly
        className="output-textarea"
        rows={12}
      />
    </div>
  )
}

export default OutputDisplay
