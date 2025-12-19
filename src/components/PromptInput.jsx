function PromptInput({ value, onChange, disabled }) {
  const charCount = value.length

  return (
    <div className="prompt-input-section">
      <div className="label-row">
        <label htmlFor="user-prompt">Your Prompt</label>
        <span className="char-count">{charCount} characters</span>
      </div>
      <textarea
        id="user-prompt"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Enter your AI prompt here..."
        className="prompt-textarea"
        rows={8}
      />
    </div>
  )
}

export default PromptInput
