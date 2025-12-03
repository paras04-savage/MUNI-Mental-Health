import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, GamepadIcon, Calendar, Coins, TrendingUp, Activity } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Welcome Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                नमस्ते, {user?.fullName}! 👋
              </h1>
              <p className="text-gray-600 mt-2">
                आपकी मानसिक स्वास्थ्य यात्रा में आपका स्वागत है
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <div className="text-center bg-yellow-50 px-6 py-3 rounded-xl">
                <div className="flex items-center justify-center">
                  <Coins className="w-6 h-6 text-yellow-600 mr-2" />
                  <p className="text-2xl font-bold text-gray-900">{user?.coins || 250}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">Coins</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Brain className="w-8 h-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-gray-600">Assessments</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <GamepadIcon className="w-8 h-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-gray-600">Games Played</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Coins className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-gray-600">Coins Earned</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-gray-600">Consultations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/assessment"
            className="block bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Take Assessment</h3>
                <p className="text-blue-100">AI-powered mental health check</p>
              </div>
              <Brain className="w-10 h-10 text-blue-200" />
            </div>
          </Link>

          <Link
            to="/games"
            className="block bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Play Games</h3>
                <p className="text-green-100">Earn coins & improve wellness</p>
              </div>
              <GamepadIcon className="w-10 h-10 text-green-200" />
            </div>
          </Link>

          <Link
            to="/consultation"
            className="block bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Book Consultation</h3>
                <p className="text-purple-100">Connect with professionals</p>
              </div>
              <Calendar className="w-10 h-10 text-purple-200" />
            </div>
          </Link>
        </div>

        {/* Recent Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Recent Assessments */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Assessments</h2>
            <div className="text-center py-8">
              <Brain className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No assessments yet</p>
              <Link
                to="/assessment"
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium inline-block"
              >
                Take your first assessment
              </Link>
            </div>
          </div>

          {/* Recent Consultations */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Consultations</h2>
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No consultations yet</p>
              <Link
                to="/consultation"
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium inline-block"
              >
                Book your first consultation
              </Link>
            </div>
          </div>
        </div>

        {/* Profile Completion Reminder */}
        {!user?.profileCompleted && (
          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <div className="flex items-start mb-4 sm:mb-0">
                <Activity className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-medium text-yellow-800">Complete Your Profile</h3>
                  <p className="text-yellow-700 mt-1">
                    Complete your profile to get personalized recommendations
                  </p>
                </div>
              </div>
              <Link
                to="/personal-info"
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 whitespace-nowrap"
              >
                Complete Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;