import React, { useState, useEffect } from 'react';
import { Video, Short } from '../types';
import { CloseIcon } from './Icons';

interface EditVideoModalProps {
  video: Video | Short;
  allTags: string[];
  onClose: () => void;
  onSave: (video: Video | Short) => void;
}

const EditVideoModal: React.FC<EditVideoModalProps> = ({ video, allTags, onClose, onSave }) => {
  const [formData, setFormData] = useState<Video | Short>(video);
  const [selectedTags, setSelectedTags] = useState<string[]>(video.tags || []);

  useEffect(() => {
    setFormData(video);
    setSelectedTags(video.tags || []);
  }, [video]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTagSelection = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, tags: selectedTags });
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-dark-2 rounded-2xl shadow-xl w-full max-w-2xl relative p-8 transform transition-all max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>

        <h2 className="text-2xl font-bold mb-6">Edit Video</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="editTitle" className="block text-sm font-medium text-gray-300 mb-1">Title</label>
            <input type="text" id="editTitle" name="title" value={formData.title} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
          </div>
          <div>
            <label htmlFor="editVideoUrl" className="block text-sm font-medium text-gray-300 mb-1">Video URL or Link</label>
            <input type="url" id="editVideoUrl" name="videoUrl" value={formData.videoUrl} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
          </div>
          <div>
            <label htmlFor="editThumbnailUrl" className="block text-sm font-medium text-gray-300 mb-1">Thumbnail URL</label>
            <input type="url" id="editThumbnailUrl" name="thumbnailUrl" value={formData.thumbnailUrl} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
          </div>
          <div>
            <label htmlFor="editDescription" className="block text-sm font-medium text-gray-300 mb-1">Description</label>
            <textarea id="editDescription" name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Tags</label>
            <div className="bg-dark-3 p-3 rounded-lg flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => handleTagSelection(tag)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                    selectedTags.includes(tag) 
                    ? 'bg-brand-red text-white' 
                    : 'bg-dark-1 hover:bg-dark-3 text-gray-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="bg-dark-3 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-brand-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditVideoModal;