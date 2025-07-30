import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Shield, Calendar, Edit3, Save, X } from 'lucide-react';
import { jwtDecode } from 'jwt-decode';

interface UserProfile {
  id: string;
  email: string;
  role: string;
  createdAt: string;
  name?: string;
}

const ProfilePage = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        // Mock profile data based on token
        const mockProfile: UserProfile = {
          id: decoded.id || '1',
          email: decoded.email || 'user@example.com',
          role: decoded.role || 'user',
          createdAt: decoded.iat ? new Date(decoded.iat * 1000).toISOString() : new Date().toISOString(),
          name: localStorage.getItem('userName') || ''
        };
        setProfile(mockProfile);
        setEditedName(mockProfile.name || '');
      } catch (error) {
        console.error('Error decoding token:', error);
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
    setLoading(false);
  }, [navigate]);

  const handleSaveName = () => {
    if (profile) {
      // Save to localStorage (in a real app, this would be an API call)
      localStorage.setItem('userName', editedName);
      setProfile({ ...profile, name: editedName });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedName(profile?.name || '');
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRoleBadgeColor = (role: string) => {
    return role === 'admin' 
      ? 'bg-gradient-to-r from-purple-500 to-purple-600' 
      : 'bg-gradient-to-r from-blue-500 to-blue-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Profile not found</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-xl rounded-lg shadow-lg border border-white/20 hover:bg-white/90 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-white/20">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Profile
                </h1>
                <p className="text-gray-600 mt-1">Manage your account information</p>
              </div>
            </div>
            
            <span className={`px-3 py-1 ${getRoleBadgeColor(profile.role)} text-white text-sm font-medium rounded-full shadow-lg flex items-center gap-1`}>
              <Shield className="w-3 h-3" />
              {profile.role.charAt(0).toUpperCase() + profile.role.slice(1)}
            </span>
          </div>

          {/* Profile Information */}
          <div className="space-y-6">
            {/* Name Field */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-blue-600" />
                <div>
                  <label className="text-sm font-medium text-blue-800">Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="block w-full mt-1 px-3 py-1 bg-white border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your name"
                    />
                  ) : (
                    <p className="text-blue-700 font-medium">
                      {profile.name || 'Not set'}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSaveName}
                      className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="p-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
              <Mail className="w-5 h-5 text-green-600" />
              <div>
                <label className="text-sm font-medium text-green-800">Email</label>
                <p className="text-green-700 font-medium">{profile.email}</p>
              </div>
            </div>

            {/* Member Since */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
              <Calendar className="w-5 h-5 text-purple-600" />
              <div>
                <label className="text-sm font-medium text-purple-800">Member Since</label>
                <p className="text-purple-700 font-medium">{formatDate(profile.createdAt)}</p>
              </div>
            </div>

            {/* User ID */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
              <Shield className="w-5 h-5 text-gray-600" />
              <div>
                <label className="text-sm font-medium text-gray-800">User ID</label>
                <p className="text-gray-700 font-medium font-mono text-sm">{profile.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
