import { Crown, Shield, User } from 'lucide-react';

export const getRoleIcon = (role: string) => {
  switch (role.toLowerCase()) {
    case 'admin':
      return Crown;
    case 'moderator':
      return Shield;
    default:
      return User;
  }
};

export const getRoleBadgeColor = (role: string): string => {
  switch (role.toLowerCase()) {
    case 'admin':
      return 'bg-purple-100 text-purple-800 border border-purple-200';
    case 'moderator':
      return 'bg-blue-100 text-blue-800 border border-blue-200';
    default:
      return 'bg-gray-100 text-gray-800 border border-gray-200';
  }
};

export const getRoleIconColor = (role: string): string => {
  switch (role.toLowerCase()) {
    case 'admin':
      return 'text-purple-600';
    case 'moderator':
      return 'text-blue-600';
    default:
      return 'text-gray-600';
  }
};

export const getToggleRole = (currentRole: string): string => {
  return currentRole === 'admin' ? 'user' : 'admin';
};

export const getToggleRoleText = (currentRole: string): string => {
  return currentRole === 'admin' ? 'Make User' : 'Make Admin';
};
