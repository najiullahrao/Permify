import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Shield, User, AlertTriangle, X } from 'lucide-react';

const DashboardPage = () => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('role');
  const [showWarning, setShowWarning] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const handleAdminAccess = () => {
    navigate('/admin');
  };

  const handleProfileClick = () => {
    if (userRole === 'admin') {
      navigate('/profile');
    } else {
      setShowWarning(true);
    }
  };

  const closeWarning = () => {
    setShowWarning(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/20">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Welcome! You are logged in.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {userRole === 'admin' && (
              <button
                onClick={handleAdminAccess}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Shield className="w-4 h-4" />
                Admin
              </button>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-white/20">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full mb-4 shadow-lg">
              <span className="text-2xl">✓</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Access Granted</h2>
            <p className="text-gray-600 mb-6">You have successfully logged in and can access the dashboard.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              <button
                onClick={handleProfileClick}
                className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200 hover:from-blue-100 hover:to-blue-200 transition-all duration-200 transform hover:scale-105 text-left w-full relative"
              >
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <h3 className="font-semibold text-blue-800">Profile</h3>
                  {userRole === 'admin' && (
                    <span className="ml-auto px-2 py-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs font-medium rounded-full">
                      ADMIN
                    </span>
                  )}{
                    userRole === 'user' && (
                      <span className="ml-auto px-2 py-1 bg-gradient-to-r from-yellow-500 to-yellow-500 text-white text-xs font-medium rounded-full flex items-center gap-1">
                        <AlertTriangle size={12} className="text-white" />
                      </span>
                    )
                  }
                </div>
                <p className="text-blue-600 text-sm">
                  {userRole === 'admin' ? 'Manage your account settings' : 'Admin access required'}
                </p>
              </button>
              
              {userRole === 'admin' && (
                <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                  <h3 className="font-semibold text-purple-800 mb-2">Analytics</h3>
                  <p className="text-purple-600 text-sm">View your activity data</p>
                </div>
              )}
              
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-800 mb-2">Settings</h3>
                <p className="text-green-600 text-sm">Configure your preferences</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 transform animate-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Access Denied</h3>
              </div>
              <button
                onClick={closeWarning}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-2">
                Only administrators can access the Profile section.
              </p>
              <p className="text-sm text-gray-500">
                Please contact your system administrator if you need access to this feature.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={closeWarning}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={closeWarning}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;