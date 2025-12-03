import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  Briefcase, 
  GraduationCap, 
  Music, 
  Film, 
  Activity,
  FileText,
  ArrowRight,
  Save
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const PersonalInfo = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    occupation: '',
    education: '',
    musicPreferences: '',
    movieGenres: '',
    exercisePreferences: '',
    mentalHealthHistory: ''
  });

  useEffect(() => {
    if (user?.personalInfo) {
      setFormData({
        age: user.personalInfo.age || '',
        gender: user.personalInfo.gender || '',
        occupation: user.personalInfo.occupation || '',
        education: user.personalInfo.education || '',
        musicPreferences: user.personalInfo.musicPreferences || '',
        movieGenres: user.personalInfo.movieGenres || '',
        exercisePreferences: user.personalInfo.exercisePreferences || '',
        mentalHealthHistory: user.personalInfo.mentalHealthHistory || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await updateProfile({
        personalInfo: formData
      });

      if (result.success) {
        toast.success('Profile updated successfully!');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Personal Information</h1>
          <p className="text-gray-600">कृपया अपनी जानकारी भरें ताकि हम आपको बेहतर सेवा दे सकें</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Age */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  Age (उम्र)
                </label>
                <input
                  type="number"
                  name="age"
                  min="13"
                  max="120"
                  required
                  value={formData.age}
                  onChange={handleChange}
                />  
              </div>  
            </div>
            <button
            type="Submit"  
            className="flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            disabled={loading}
            >
            <Save className='w-4 h-4 mr-2' />
            {loading ? "saving..." : "Save Information"}
           </button> 
          </form>
        </motion.div>
      </div>
    </div>
  );
}
export default PersonalInfo;