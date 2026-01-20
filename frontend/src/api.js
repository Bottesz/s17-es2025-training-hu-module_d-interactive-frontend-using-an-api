import axios from 'axios';

// Létrehozunk egy alap axios példányt a szerver címével
const myAxios = axios.create({
  baseURL: 'http://localhost:5000',
});

// Függvény az engedélyezési fejlécek (token) kinyeréséhez
export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export default myAxios;