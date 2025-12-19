function PromptOptions({
  modelType,
  optimizationGoal,
  outputFormat,
  onModelTypeChange,
  onOptimizationGoalChange,
  onOutputFormatChange,
  disabled
}) {
  return (
    <div className="options-section">
      <h3>Optimization Options</h3>
      <div className="options-grid">
        <div className="option-group">
          <label htmlFor="model-type">Target Model Type</label>
          <select
            id="model-type"
            value={modelType}
            onChange={(e) => onModelTypeChange(e.target.value)}
            disabled={disabled}
            className="option-select"
          >
            <option value="general">General chat</option>
            <option value="code">Code generation</option>
            <option value="image">Image generation</option>
          </select>
        </div>

        <div className="option-group">
          <label htmlFor="optimization-goal">Optimization Goal</label>
          <select
            id="optimization-goal"
            value={optimizationGoal}
            onChange={(e) => onOptimizationGoalChange(e.target.value)}
            disabled={disabled}
            className="option-select"
          >
            <option value="clarity">Clarity</option>
            <option value="strictness">Strictness</option>
            <option value="creativity">Creativity</option>
          </select>
        </div>

        <div className="option-group">
          <label htmlFor="output-format">Output Format</label>
          <select
            id="output-format"
            value={outputFormat}
            onChange={(e) => onOutputFormatChange(e.target.value)}
            disabled={disabled}
            className="option-select"
          >
            <option value="paragraphs">Paragraphs</option>
            <option value="bullets">Bullet points</option>
            <option value="steps">Step-by-step</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default PromptOptions
