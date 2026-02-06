import { useState, useEffect, useCallback } from 'react';

interface AuthState {
  isLoggedIn: boolean;
  userRole: 'guest' | 'tenantAdmin' | 'platformAdmin';
  userName: string | null;
  loading: boolean; // Added loading state
}

const getInitialState = (): AuthState => {
  const storedAuth = localStorage.getItem('swishAuth');
  if (storedAuth) {
    try {
      const parsedState = JSON.parse(storedAuth);
      return { ...parsedState, loading: false }; // Ensure loading is false after init
    } catch (e) {
      console.error("Failed to parse stored auth state", e);
      localStorage.removeItem('swishAuth'); // Clear corrupted data
    }
  }
  return {
    isLoggedIn: false,
    userRole: 'guest',
    userName: null,
    loading: false, // Initial loading state is false
  };
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>(getInitialState);

  // No specific async loading happens *within* this hook's initialization
  // so loading state will always be false after initial synchronous check.
  // We could add a slight delay if we wanted to simulate async, but for MVP it's fine.

  useEffect(() => {
    localStorage.setItem('swishAuth', JSON.stringify(authState));
  }, [authState]);

  const login = useCallback((username: string, role: AuthState['userRole']) => {
    setAuthState({
      isLoggedIn: true,
      userRole: role,
      userName: username,
      loading: false, // Ensure loading is false on login
    });
  }, []);

  const logout = useCallback(() => {
    setAuthState({
      isLoggedIn: false,
      userRole: 'guest',
      userName: null,
      loading: false, // Ensure loading is false on logout
    });
  }, []);

  // Simple registration simulation (just logs in directly)
  const register = useCallback((username: string, password: string, role: AuthState['userRole'] = 'tenantAdmin') => {
    // In a real app, this would involve API calls, hashing passwords, etc.
    // For MVP, just simulate successful registration by logging in.
    console.log(`Simulating registration for ${username} with password ${password} and role ${role}`);
    login(username, role);
    return true; // Simulate success
  }, [login]);

  return {
    ...authState,
    login,
    logout,
    register,
  };
};
