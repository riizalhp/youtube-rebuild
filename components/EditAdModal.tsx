
import React, { useState, useEffect } from 'react';
import { Ad } from '../types';
import { CloseIcon } from './Icons';

interface EditAdModalProps {
  ad: Ad;
  onClose: () => void;
  onSave: (ad: Ad) => void;
}

const EditAdModal: React.FC<EditAdModalProps> = ({ ad, onClose, onSave }) => {
  const [formData, setFormData] = useState<Ad>(ad);

  useEffect(() => {
    setFormData(ad);
  }, [ad]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value as any }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    // Handles both Date objects and string representations
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return ''; // Invalid date
    return date.toISOString().split('T')[0];
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-dark-2 rounded-2xl shadow-xl w-full max-w-2xl relative p-8 transform transition-all max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>

        <h2 className="text-2xl font-bold mb-6">Edit Ad</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="editAdPlacement" className="block text-sm font-medium text-gray-300 mb-1">Placement</label>
                <select id="editAdPlacement" name="placement" value={formData.placement} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2">
                    <option value="banner">Banner (Home/Video Page)</option>
                    <option value="short">Short (In-feed)</option>
                </select>
            </div>
          <div>
              <label htmlFor="editAdImageUrl" className="block text-sm font-medium text-gray-300 mb-1">Ad Image URL</label>
              <input type="url" id="editAdImageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
          </div>
          <div>
              <label htmlFor="editAdTitle" className="block text-sm font-medium text-gray-300 mb-1">Ad Title</label>
              <input type="text" id="editAdTitle" name="title" value={formData.title} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
          </div>
          <div>
              <label htmlFor="editAdDescription" className="block text-sm font-medium text-gray-300 mb-1">Ad Description</label>
              <input type="text" id="editAdDescription" name="description" value={formData.description} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" />
          </div>
          <div>
              <label htmlFor="editAdLinkUrl" className="block text-sm font-medium text-gray-300 mb-1">Ad Link URL</label>
              <input type="url" id="editAdLinkUrl" name="linkUrl" value={formData.linkUrl} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="editAdStartDate" className="block text-sm font-medium text-gray-300 mb-1">Start Date (Optional)</label>
                <input type="date" id="editAdStartDate" name="startDate" value={formatDate(formData.startDate)} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" />
              </div>
              <div>
                <label htmlFor="editAdEndDate" className="block text-sm font-medium text-gray-300 mb-1">End Date (Optional)</label>
                <input type="date" id="editAdEndDate" name="endDate" value={formatDate(formData.endDate)} onChange={handleChange} className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2" />
              </div>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="bg-dark-3 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAdModal;
