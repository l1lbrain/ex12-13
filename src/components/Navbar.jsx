import { Link, useNavigate } from 'react-router';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ username }) => {
  const navigate = useNavigate();
  const {logout} = useContext(AuthContext);
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="flex space-x-6 font-medium">
        {/* <Link to="/products" state={{username}} className="hover:text-blue-400 transition-colors">📦 Sản phẩm</Link>
        <Link to="/categories" state={{username}} className="hover:text-blue-400 transition-colors">🗂️ Danh mục</Link> */}
        <Link to="/products" className="hover:text-blue-400 transition-colors">📦 Sản phẩm</Link>
        <Link to="/categories" className="hover:text-blue-400 transition-colors">🗂️ Danh mục</Link>
      </div>
      <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm font-semibold transition-colors">
        Đăng xuất
      </button>
    </nav>
  );
};

export default Navbar;