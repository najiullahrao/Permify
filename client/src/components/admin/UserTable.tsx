import React from 'react';
import { Mail, Edit, Trash2, Loader } from 'lucide-react';
import type { User } from '../../hooks/useUsers';
import { getRoleIcon, getRoleBadgeColor, getRoleIconColor, getToggleRole } from '../../utils/roleUtils';

interface UserTableProps {
  users: User[];
  actionLoading: number | null;
  onRoleChange: (userId: number, newRole: string) => Promise<boolean>;
  onDelete: (userId: number) => Promise<boolean>;
}

export const UserTable: React.FC<UserTableProps> = ({
  users,
  actionLoading,
  onRoleChange,
  onDelete
}) => {
  const handleRoleChange = async (userId: number, currentRole: string) => {
    try {
      const newRole = getToggleRole(currentRole);
      await onRoleChange(userId, newRole);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to update user role');
    }
  };

  const handleDelete = async (userId: number) => {
    try {
      await onDelete(userId);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to delete user');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">User</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((user: User) => {
              const RoleIcon = getRoleIcon(user.role);
              const isLoading = actionLoading === user.id;

              return (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold">
                        {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">{user.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <RoleIcon className={`w-4 h-4 ${getRoleIconColor(user.role)}`} />
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleRoleChange(user.id, user.role)}
                        disabled={isLoading}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
                        title={user.role === 'admin' ? 'Change to User' : 'Change to Admin'}
                      >
                        {isLoading ? (
                          <Loader className="w-4 h-4 animate-spin" />
                        ) : (
                          <Edit className="w-4 h-4" />
                        )}
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        disabled={isLoading}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete User"
                      >
                        {isLoading ? (
                          <Loader className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
