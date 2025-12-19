import { useState } from 'react'

function ApiKeyInput({ apiKey, onSave }) {
  const [isEditing, setIsEditing] = useState(!apiKey)
  const [tempKey, setTempKey] = useState(apiKey)

  const handleSave = () => {
    if (tempKey.trim()) {
      onSave(tempKey.trim())
      setIsEditing(false)
    }
  }

  const handleEdit = () => {
    setTempKey(apiKey)
    setIsEditing(true)
  }

  if (!isEditing && apiKey) {
    return (
      <div className="api-key-section">
        <div className="api-key-status">
          <span className="status-indicator"></span>
          <span>API Key configured</span>
          <button className="edit-button" onClick={handleEdit}>
            Edit
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="api-key-section">
      <label htmlFor="api-key">Anthropic API Key</label>
      <div className="api-key-input-group">
        <input
          id="api-key"
          type="password"
          value={tempKey}
          onChange={(e) => setTempKey(e.target.value)}
          placeholder="sk-ant-..."
          className="api-key-input"
        />
        <button onClick={handleSave} className="save-button">
          Save
        </button>
      </div>
      <p className="warning-text">
        Your API key is stored locally in your browser and never sent anywhere except directly to Anthropic's API.
      </p>
    </div>
  )
}

export default ApiKeyInput
