import { createContext, useState } from 'react';

// 1. Tạo Context
export const AuthContext = createContext();

// 2. Tạo Provider Component để bọc toàn bộ ứng dụng
export const AuthProvider = ({ children }) => {
  // Kiểm tra localStorage xem đã có user chưa
  const [username, setUsername] = useState(() => {
    return localStorage.getItem('username') || null;
  });

  // Hàm xử lý khi đăng nhập thành công
  const login = (user) => {
    setUsername(user);
    localStorage.setItem('username', user); 
  };

  // Hàm xử lý khi đăng xuất
  const logout = () => {
    setUsername(null);
    localStorage.removeItem('username');
  };

  return (
    <AuthContext.Provider value={{ username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};