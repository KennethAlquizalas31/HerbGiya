import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EditPlant.css';

const EditPlant = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: 'Lagundi',
    scientificName: 'Vitex negundo',
    description: 'Lagundi is a medicinal plant used to treat cough, asthma, and fever, It has anti-inflammatory properties',
    medicalUses: 'Cough relief, Asthma, Fever',
    preparationMethod: 'Boiling (Decoction)',
    dosages: [
      '1/2 cup every 4 hours',
      'Children (7-12 yrs) 1/4 cup every 4 hours'
    ],
    warnings: 'Not for pregnant women',
    steps: [
      'Wash 5-7 fresh Lagundi leaves',
      'Boil in 2 cups of water until reduced to 1 cup',
      'Strain and drink warm'
    ]
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddDosage = () => {
    setFormData(prev => ({
      ...prev,
      dosages: [...prev.dosages, '']
    }));
  };

  const handleAddStep = () => {
    setFormData(prev => ({
      ...prev,
      steps: [...prev.steps, '']
    }));
  };

  const handleDosageChange = (index, value) => {
    const newDosages = [...formData.dosages];
    newDosages[index] = value;
    setFormData(prev => ({
      ...prev,
      dosages: newDosages
    }));
  };

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.steps];
    newSteps[index] = value;
    setFormData(prev => ({
      ...prev,
      steps: newSteps
    }));
  };

  const handleSave = () => {
    // Save logic here
    navigate('/plant-management');
  };

  const handleCancel = () => {
    navigate('/plant-management');
  };

  return (
    <div className="edit-plant">
      <h1 className="page-title">Edit Plant Information</h1>

      <div className="edit-grid">
        <div className="edit-section basic-info">
          <h2>Basic information</h2>
          
          <div className="form-group">
            <label>Plant Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Scientific Name</label>
            <input
              type="text"
              name="scientificName"
              value={formData.scientificName}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="edit-section plant-image">
          <div className="image-upload">
            <img 
              src="data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 40 L110 70 L95 65 L105 90 L90 85 L100 110 L110 85 L95 90 L105 65 L90 70 L100 40Z' fill='%2322c55e'/%3E%3Cpath d='M100 60 L103 75 L108 72 L105 85 L100 82 L95 85 L92 72 L97 75 L100 60Z' fill='%2316a34a'/%3E%3C/svg%3E" 
              alt="Plant"
              className="plant-preview"
            />
            <button className="replace-photo-btn">Replace Photo</button>
          </div>
        </div>

        <div className="edit-section medical-uses">
          <h3>Medical Uses</h3>
          <input
            type="text"
            name="medicalUses"
            value={formData.medicalUses}
            onChange={handleInputChange}
          />
        </div>

        <div className="edit-section preparation">
          <h3>Preperation Method</h3>
          <input
            type="text"
            name="preparationMethod"
            value={formData.preparationMethod}
            onChange={handleInputChange}
          />

          <div className="steps-list">
            {formData.steps.map((step, index) => (
              <div key={index} className="step-item">
                <span className="step-number">{index + 1}.</span>
                <input
                  type="text"
                  value={step}
                  onChange={(e) => handleStepChange(index, e.target.value)}
                />
              </div>
            ))}
            <button className="add-step-btn" onClick={handleAddStep}>
              + Add Step
            </button>
          </div>
        </div>

        <div className="edit-section dosage">
          <h3>Dosage & Safety</h3>
          <div className="dosage-list">
            {formData.dosages.map((dosage, index) => (
              <input
                key={index}
                type="text"
                value={dosage}
                onChange={(e) => handleDosageChange(index, e.target.value)}
              />
            ))}
            <button className="add-dosage-btn" onClick={handleAddDosage}>
              + Add Dosage
            </button>
          </div>
        </div>

        <div className="edit-section warnings">
          <h3>Warnings!</h3>
          <input
            type="text"
            name="warnings"
            value={formData.warnings}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div className="action-buttons">
        <button className="cancel-btn" onClick={handleCancel}>
          Cancel
        </button>
        <button className="save-btn" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default EditPlant;
