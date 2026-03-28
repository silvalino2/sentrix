// Mock auth for demo mode when backends aren't running
export const isMockAuthEnabled = () => {
  return import.meta.env.VITE_MOCK_AUTH === 'true';
};

export const mockLogin = async (email, password) => {
  await new Promise(r => setTimeout(r, 500));
  if (email && password) {
    return {
      success: true,
      token: 'mock-token-' + Date.now(),
      user: { id: '1', name: email.split('@')[0], email }
    };
  }
  return { success: false, error: 'Invalid credentials' };
};

export const mockSignup = async (name, email, password) => {
  await new Promise(r => setTimeout(r, 500));
  return {
    success: true,
    token: 'mock-token-' + Date.now(),
    user: { id: Date.now().toString(), name, email }
  };
};
