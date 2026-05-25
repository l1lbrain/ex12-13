import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { login } from '../store/authSlice';

const Login = () => {
  const [usernameInput, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const username = useSelector((state) => state.auth.username);

  useEffect(() => {
    if (username) {
      navigate('/products');
    }
  }, [username, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (usernameInput === 'admin') {
      alert('Đăng nhập thành công!');
      dispatch(login(usernameInput)); 
      navigate('/products'); 
    } else {
      alert('Bạn không có quyền truy cập!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">ĐĂNG NHẬP HỆ THỐNG</h2>
        <div className="mb-4">
          <label className="block text-slate-600 text-sm font-semibold mb-2">Tài khoản</label>
          <input type="text" value={usernameInput} onChange={e => setUsername(e.target.value)} required 
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="mb-6">
          <label className="block text-slate-600 text-sm font-semibold mb-2">Mật khẩu</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required 
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button type="submit" className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2 rounded transition-colors cursor-pointer">
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;