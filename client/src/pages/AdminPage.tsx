import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Shield, 
  Search, 
  UserPlus,
  Download,
  RefreshCw,
  ArrowLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import { UserCard } from '../components/admin/UserCard';
import { UserTable } from '../components/admin/UserTable';
import { LoadingState } from '../components/admin/LoadingState';
import { ErrorState } from '../components/admin/ErrorState';

const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const { users, loading, error, actionLoading, fetchUsers, deleteUser, updateUserRole, getCurrentUserId } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');

  // Filter users based on search term and role
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = filterRole === 'all' || user.role.toLowerCase() === filterRole.toLowerCase();
      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, filterRole]);

  const handleDeleteUser = async (userId: number): Promise<boolean> => {
    try {
      await deleteUser(userId);
      alert('User deleted successfully!');
      return true;
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  };

  const handleRoleChange = async (userId: number, newRole: string): Promise<boolean> => {
    try {
      const currentUserId = getCurrentUserId();
      const isCurrentUser = currentUserId === userId;
      
      // Special warning for current user changing their own role from admin
      if (isCurrentUser && newRole !== 'admin') {
        const confirmed = window.confirm(
          `⚠️ WARNING: You are about to change your own role from 'admin' to '${newRole}'.\n\n` +
          `This will immediately remove your admin privileges and you will be logged out.\n\n` +
          `Are you absolutely sure you want to continue?`
        );
        
        if (!confirmed) {
          return false;
        }
      }
      
      await updateUserRole(userId, newRole);
      
      if (isCurrentUser && newRole !== 'admin') {
        alert('Your role has been changed. You will be redirected to login in a moment...');
      } else {
        alert('User role updated successfully!');
      }
      
      return true;
    } catch (error) {
      console.error('Error updating user role:', error);
      return false;
    }
  };

  const handleRetry = () => {
    fetchUsers();
  };

  const renderUserGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredUsers.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          actionLoading={actionLoading}
          onRoleChange={handleRoleChange}
          onDelete={handleDeleteUser}
        />
      ))}
    </div>
  );

  const renderUserList = () => (
    <UserTable
      users={filteredUsers}
      actionLoading={actionLoading}
      onRoleChange={handleRoleChange}
      onDelete={handleDeleteUser}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <button
                      onClick={() => navigate('/dashboard')}
                      className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-xl rounded-lg shadow-lg border border-white/20 hover:bg-white/90 transition-all duration-200"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Dashboard
                    </button>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Admin Portal</h2>
          <p className="text-gray-600 text-lg">Welcome, Admin! You have access to this page.</p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header with Search and Controls */}
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">User Management</h3>
                {!loading && !error && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {filteredUsers.length} users
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full sm:w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                    className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-gray-700 rounded-lg transition-colors font-medium"
                  >
                    {viewMode === 'grid' ? 'List View' : 'Grid View'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {loading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState error={error} onRetry={handleRetry} />
            ) : users.length > 0 ? (
              <div>
                {filteredUsers.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-lg font-medium">No users found</p>
                    <p className="text-sm">Try adjusting your search or filter criteria</p>
                  </div>
                ) : (
                  <>
                    {viewMode === 'grid' ? renderUserGrid() : renderUserList()}
                    
                    {/* Stats Footer */}
                    <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Showing {filteredUsers.length} of {users.length} users</span>
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                            <Download className="w-4 h-4" />
                            Export
                          </button>
                          <button 
                            onClick={fetchUsers}
                            className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                          >
                            <RefreshCw className="w-4 h-4" />
                            Refresh
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-lg font-semibold text-gray-900 mb-2">No Users Found</p>
                <p className="text-gray-600 text-center mb-4">
                  There are currently no users in the system.
                </p>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium">
                  <UserPlus className="w-4 h-4" />
                  Add First User
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


export default AdminPage;
