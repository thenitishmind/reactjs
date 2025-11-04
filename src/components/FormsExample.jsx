import React, { useState } from 'react'

/**
 * FormsExample - Demonstrates Controlled Components and Form Handling
 * 
 * Interview Points:
 * - Controlled components (value + onChange)
 * - Uncontrolled components (useRef)
 * - Form validation
 * - Multiple input handling
 * - Form submission
 */

function FormsExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    interests: [],
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (type === 'checkbox') {
      // Handle checkbox arrays (interests)
      setFormData(prev => ({
        ...prev,
        interests: checked
          ? [...prev.interests, value]
          : prev.interests.filter(item => item !== value)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validate = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.age) {
      newErrors.age = 'Age is required'
    } else if (formData.age < 18 || formData.age > 100) {
      newErrors.age = 'Age must be between 18 and 100'
    }
    
    if (!formData.gender) {
      newErrors.gender = 'Please select a gender'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validate()) {
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          name: '',
          email: '',
          age: '',
          gender: '',
          interests: [],
          message: ''
        })
      }, 3000)
    }
  }

  const interests = ['Programming', 'Design', 'Music', 'Sports', 'Reading']

  return (
    <div className="section">
      <h2>8. Forms and Controlled Components</h2>
      <div className="example-title">Understanding: Controlled vs Uncontrolled components, form validation</div>
      
      <div className="card">
        <h3>Controlled Form Example</h3>
        {submitted && (
          <div className="success">
            ✅ Form submitted successfully! Check console for data.
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          {/* Text Input */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Name *
            </label>
            <input
              className="input"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
            {errors.name && <div className="error" style={{ fontSize: '12px', marginTop: '5px' }}>{errors.name}</div>}
          </div>

          {/* Email Input */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Email *
            </label>
            <input
              className="input"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            {errors.email && <div className="error" style={{ fontSize: '12px', marginTop: '5px' }}>{errors.email}</div>}
          </div>

          {/* Number Input */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Age *
            </label>
            <input
              className="input"
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age"
              min="18"
              max="100"
            />
            {errors.age && <div className="error" style={{ fontSize: '12px', marginTop: '5px' }}>{errors.age}</div>}
          </div>

          {/* Select Dropdown */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Gender *
            </label>
            <select
              className="input"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && <div className="error" style={{ fontSize: '12px', marginTop: '5px' }}>{errors.gender}</div>}
          </div>

          {/* Checkboxes */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
              Interests
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {interests.map(interest => (
                <label key={interest} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    value={interest}
                    checked={formData.interests.includes(interest)}
                    onChange={handleChange}
                    style={{ marginRight: '5px' }}
                  />
                  {interest}
                </label>
              ))}
            </div>
          </div>

          {/* Textarea */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Message
            </label>
            <textarea
              className="input"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter your message"
              rows="4"
              style={{ resize: 'vertical' }}
            />
          </div>

          <button className="button" type="submit" style={{ width: '100%' }}>
            Submit Form
          </button>
        </form>

        {/* Display Form Data */}
        <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '6px' }}>
          <h4>Form Data Preview:</h4>
          <pre style={{ fontSize: '12px', overflow: 'auto' }}>
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> Controlled components have value + onChange. 
        Form data managed by React state. Validate before submission. 
        Use handleChange for all inputs. Prevent default form submission.
      </p>
    </div>
  )
}

export default FormsExample

