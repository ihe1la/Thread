import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createThread, uploadImage } from '../services/api';

function CreateThread() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imagePath = null;
      if (image) {
        const uploaded = await uploadImage(image);
        imagePath = uploaded.data.filename;
      }
      await createThread(title, content, imagePath);
      navigate('/threads');
    } catch (err) {
      setError(err.response?.data?.error || 'Error creating thread');
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">Create Thread</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title:</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Content:</label>
            <textarea
              className="form-control"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="5"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Image (optional):</label>
            <input
              type="file"
              className="form-control"
              accept="image/jpeg,image/png,image/gif,image/svg+xml"
              onChange={(e) => setImage(e.target.files[0] || null)}
            />
          </div>
          <button type="submit" className="btn btn-primary">Create Thread</button>
        </form>
      </div>
    </div>
  );
}

export default CreateThread;
