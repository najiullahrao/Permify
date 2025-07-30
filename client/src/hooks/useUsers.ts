import { useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface DecodedToken {
  id: number;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const getCurrentUserId = useCallback((): number | null => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    try {
      const decoded = jwtDecode<DecodedToken>(token);
      return decoded.id;
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await fetch('http://localhost:5000/api/users');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const deleteUser = useCallback(async (userId: number): Promise<boolean> => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return false;
    }

    setActionLoading(userId);
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete user');
      }

      setUsers(prev => prev.filter(user => user.id !== userId));
      return true;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    } finally {
      setActionLoading(null);
    }
  }, []);

  const updateUserRole = useCallback(async (userId: number, newRole: string): Promise<boolean> => {
    if (!window.confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
      return false;
    }

    setActionLoading(userId);
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ role: newRole })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update user role');
      }

      // Check if the current user is changing their own role
      const currentUserId = getCurrentUserId();
      const isCurrentUser = currentUserId === userId;
      
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
      
      // If current user changed their own role and lost admin access, redirect to login
      if (isCurrentUser && newRole !== 'admin') {
        // Update localStorage role
        localStorage.setItem('role', newRole);
        
        // Clear auth data and redirect to login after a short delay
        setTimeout(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('role');
          window.location.href = '/login';
        }, 1500); // Give time for success message to show
      }
      
      return true;
    } catch (error) {
      console.error('Error updating user role:', error);
      throw error;
    } finally {
      setActionLoading(null);
    }
  }, []);

  return {
    users,
    loading,
    error,
    actionLoading,
    fetchUsers,
    deleteUser,
    updateUserRole,
    getCurrentUserId
  };
};
