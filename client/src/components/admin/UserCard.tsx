import React from 'react';
import { Mail, User as UserIcon, Edit, Trash2, Loader } from 'lucide-react';
import type { User } from '../../hooks/useUsers';
import { getRoleIcon, getRoleBadgeColor, getRoleIconColor, getToggleRole, getToggleRoleText } from '../../utils/roleUtils';

interface UserCardProps {
  user: User;
  actionLoading: number | null;
  onRoleChange: (userId: number, newRole: string) => Promise<boolean>;
  onDelete: (userId: number) => Promise<boolean>;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  actionLoading,
  onRoleChange,
  onDelete
}) => {
  const RoleIcon = getRoleIcon(user.role);
  const isLoading = actionLoading === user.id;

  const handleRoleChange = async () => {
    try {
      const newRole = getToggleRole(user.role);
      await onRoleChange(user.id, newRole);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to update user role');
    }
  };

  const handleDelete = async () => {
    try {
      await onDelete(user.id);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to delete user');
    }
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-semibold text-lg">
              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {user.name}
              </h4>
              <div className="flex items-center gap-1">
                <RoleIcon className={`w-4 h-4 ${getRoleIconColor(user.role)}`} />
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Mail className="w-4 h-4" />
            <span className="text-sm truncate">{user.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <UserIcon className="w-4 h-4" />
            <span className="text-sm">ID: {user.id}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button 
            onClick={handleRoleChange}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium disabled:opacity-50"
          >
            {isLoading ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              <Edit className="w-4 h-4" />
            )}
            {getToggleRoleText(user.role)}
          </button>
          <button 
            onClick={handleDelete}
            disabled={isLoading}
            className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
