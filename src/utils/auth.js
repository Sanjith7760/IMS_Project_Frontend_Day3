export const getToken = () => {
  return localStorage.getItem('token');
};

export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  localStorage.removeItem('userRole');
};

export const getUser = () => {
  return {
    token: localStorage.getItem('token'),
    username: localStorage.getItem('username'),
    role: localStorage.getItem('userRole')
  };
};

export const setUser = (userData) => {
  localStorage.setItem('token', userData.token);
  localStorage.setItem('username', userData.username);
  localStorage.setItem('userRole', userData.role);
};

export const isAuthenticated = () => {
  const token = getToken();
  return token !== null && token !== undefined;
};

export const getUserRole = () => {
  return localStorage.getItem('userRole');
};

export const hasRole = (requiredRole) => {
  const userRole = getUserRole();
  return userRole === requiredRole;
};

export const hasAnyRole = (roles) => {
  const userRole = getUserRole();
  return roles.includes(userRole);
};

export const isAdmin = () => {
  return hasRole('ROLE_ADMIN');
};

export const isManager = () => {
  return hasRole('ROLE_MANAGER');
};

export const isSales = () => {
  return hasRole('ROLE_SALES');
};