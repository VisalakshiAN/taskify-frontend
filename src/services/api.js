const BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Attach logged-in user's ID to every request
const getHeaders = () => {
  const user = JSON.parse(sessionStorage.getItem('taskify_user') || 'null');
  return {
    'Content-Type': 'application/json',
    ...(user?.id ? { 'x-user-id': String(user.id) } : {}),
  };
};

const request = async (url, options = {}) => {
  const res  = await fetch(`${BASE_URL}${url}`, {
    headers: getHeaders(),
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};

// TO
export const authAPI = {
  login:    (email, password) =>
    request('/auth/login',    { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  updateProfile: (payload) =>
    request('/auth/profile', { method: 'PUT', body: JSON.stringify(payload) }),
};

export const taskAPI = {
  getAll:  (search = '', status = '') =>
    request(`/tasks?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`),
  getOne:  (id)          => request(`/tasks/${id}`),
  create:  (payload)     => request('/tasks',     { method: 'POST',   body: JSON.stringify(payload) }),
  update:  (id, payload) => request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove:  (id)          => request(`/tasks/${id}`, { method: 'DELETE' }),
};