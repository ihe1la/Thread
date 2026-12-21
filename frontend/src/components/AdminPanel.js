import React, { useState, useEffect } from 'react';
import { getSecurityToggles, updateSecurityToggles, fetchWebhook } from '../services/api';

function AdminPanel() {
  const [toggles, setToggles] = useState({
    sanitization_level: 'strict',
    allow_svg_upload: false,
    allow_external_fetch: false,
    csp_enabled: true,
    require_strict_redirect_match: true
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [webhookResult, setWebhookResult] = useState('');

  useEffect(() => {
    const fetchToggles = async () => {
      try {
        const response = await getSecurityToggles();
        setToggles(response.data);
      } catch (err) {
        setError('Error fetching security toggles');
      }
    };

    fetchToggles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateSecurityToggles(toggles);
      setSuccess('Security toggles updated successfully');
      setError('');
    } catch (err) {
      setError('Error updating security toggles');
      setSuccess('');
    }
  };

  const handleWebhookFetch = async (e) => {
    e.preventDefault();
    try {
      const response = await fetchWebhook(webhookUrl);
      setWebhookResult(response.data.body);
      setError('');
    } catch (err) {
      setWebhookResult('');
      setError(err.response?.data?.error || 'Webhook fetch failed');
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">Admin Security Panel</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Sanitization Level:</label>
            <select
              className="form-select"
              value={toggles.sanitization_level}
              onChange={(e) => setToggles({...toggles, sanitization_level: e.target.value})}
            >
              <option value="none">None</option>
              <option value="basic">Basic</option>
              <option value="strict">Strict</option>
            </select>
          </div>
          
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={toggles.allow_svg_upload}
              onChange={(e) => setToggles({...toggles, allow_svg_upload: e.target.checked})}
            />
            <label className="form-check-label">Allow SVG Upload</label>
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={toggles.allow_external_fetch}
              onChange={(e) => setToggles({...toggles, allow_external_fetch: e.target.checked})}
            />
            <label className="form-check-label">Allow External Fetch</label>
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={toggles.csp_enabled}
              onChange={(e) => setToggles({...toggles, csp_enabled: e.target.checked})}
            />
            <label className="form-check-label">Enable Content Security Policy</label>
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={toggles.require_strict_redirect_match}
              onChange={(e) => setToggles({...toggles, require_strict_redirect_match: e.target.checked})}
            />
            <label className="form-check-label">Require Strict Redirect Match</label>
          </div>

          <button type="submit" className="btn btn-primary">Update Security Settings</button>
        </form>
        <hr />
        <h4>Webhook fetch test</h4>
        <p>Fetches a URL server-side. Requires "Allow External Fetch" above.</p>
        <form onSubmit={handleWebhookFetch}>
          <div className="mb-3">
            <label className="form-label">URL:</label>
            <input
              type="url"
              className="form-control"
              placeholder="http://localhost/api/users"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Fetch</button>
        </form>
        {webhookResult && <pre className="mt-2">{webhookResult}</pre>}
      </div>
    </div>
  );
}

export default AdminPanel;