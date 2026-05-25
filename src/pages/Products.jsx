import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { adminApi } from '../config/api';
// import { useLocation, useNavigate } from 'react-router';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selected, setSelected] = useState(null);
  // const location = useLocation();
  // const state = location.state;
  // const username = state?.username;
  // const navigate = useNavigate();

  const [categoriesList, setCategoriesList] = useState([]);
  const [warehousesList, setWarehousesList] = useState([]);

  const [form, setForm] = useState({ productCode: '', name: '', price: 0, quantity: 0, categoryId: '', warehouseId: '' });

  const loadProducts = async () => {
    try {
      const res = await adminApi.get(`/products?page=${page}&size=10`);
      setProducts(res.data.content);
      setTotalPages(res.data.totalPages);
    } catch (err) { console.error(err); }
  };

  const loadMetadata = async () => {
    try {
      const [catRes, whRes] = await Promise.all([
        adminApi.get('/categories'),
        adminApi.get('/warehouses')
      ]);

      const cats = catRes.data.content || [];
      const whs = whRes.data.content || [];

      setCategoriesList(cats);
      setWarehousesList(whs);

      // Gán ID của phần tử đầu tiên làm mặc định ban đầu cho form (Tránh lỗi id bị nhảy số)
      setForm(prev => ({
        ...prev,
        categoryId: cats[0]?.id || '',
        warehouseId: whs[0]?.id || ''
      }));
    } catch (err) {
      console.error("Lỗi khi tải danh mục hoặc kho hàng:", err);
    }
  };

  // useEffect(() => { loadProducts(); }, [page]);

  // Load sản phẩm 
  useEffect(() => {
  const fetchData = async () => {
    await loadProducts();
  };
  fetchData();
}, [page]);

  useEffect(() => {
  const fetchMetaData = async () => {
    await loadMetadata();
  };
  fetchMetaData();
}, []);


  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (selected) {
        await adminApi.put(`/products/${selected.id}`, form);
        alert('Cập nhật thành công!');
      } else {
        await adminApi.post('/products', form);
        alert('Thêm mới thành công!');
      }
      resetForm();
      loadProducts();
    } catch (err) { console.error(err); alert('Có lỗi xảy ra!'); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) {
      try {
        await adminApi.delete(`/products/${id}`);
        alert('Xóa thành công!');
        loadProducts();
      } catch (err) { console.error(err); alert('Không thể xóa!'); }
    }
  };

  const resetForm = () => {
    setSelected(null);
    setForm({ productCode: '', name: '', price: 0, quantity: 0, categoryId: categoriesList[0]?.id || '', warehouseId: warehousesList[0]?.id || '' });
  };

  const handleEditSelect = (p) => {
    setSelected(p);
    setForm({
      productCode: p.productCode,
      name: p.name,
      price: p.price,
      quantity: p.quantity,
      // Nếu API trả về nguyên object category/warehouse, ta lấy .id, ngược lại giữ nguyên p.categoryId
      categoryId: p.category?.id || p.categoryId || categoriesList[0]?.id || '',
      warehouseId: p.warehouse?.id || p.warehouseId || warehousesList[0]?.id || ''
    });
  };

  return (
    // <div className="min-h-screen bg-slate-50 text-slate-800">
    //   {username ? (
    //   <div>
    //     {/* <Navbar username={username} /> */}
    //     <Navbar />
    //     <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
    //     {/* KHỐI DANH SÁCH */}
    //     <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
    //       <h3 className="text-xl font-bold mb-4 text-slate-700">📦 Danh sách Sản phẩm</h3>
    //       <div className="overflow-x-auto">
    //         <table className="w-full text-left border-collapse">
    //           <thead>
    //             <tr className="bg-slate-100 text-slate-600 text-sm uppercase">
    //               <th className="p-3 border-b">Mã SP</th>
    //               <th className="p-3 border-b">Tên sản phẩm</th>
    //               <th className="p-3 border-b">Giá</th>
    //               <th className="p-3 border-b">SL</th>
    //               <th className="p-3 border-b text-center">Hành động</th>
    //             </tr>
    //           </thead>
    //           <tbody className="divide-y divide-slate-100 text-sm">
    //             {products.map(p => (
    //               <tr key={p.id} className="hover:bg-slate-50 transition-colors">
    //                 <td className="p-3 font-semibold text-blue-600">{p.productCode}</td>
    //                 <td className="p-3">{p.name}</td>
    //                 <td className="p-3 text-emerald-600 font-medium">${p.price}</td>
    //                 <td className="p-3">{p.quantity}</td>
    //                 <td className="p-3 text-center space-x-2">
    //                   <button onClick={() => { setSelected(p); setForm(p); }} className="bg-amber-500 text-white px-2.5 py-1 rounded text-xs hover:bg-amber-600">Sửa / Xem</button>
    //                   <button onClick={() => handleDelete(p.id)} className="bg-red-500 text-white px-2.5 py-1 rounded text-xs hover:bg-red-600">Xóa</button>
    //                 </td>
    //               </tr>
    //             ))}
    //           </tbody>
    //         </table>
    //       </div>

    //       {/* THANH PHÂN TRANG */}
    //       <div className="mt-6 flex justify-between items-center bg-slate-50 p-3 rounded border">
    //         <button disabled={page === 0} onClick={() => setPage(p => p - 1)} className="px-3 py-1 bg-white border rounded shadow-sm text-sm disabled:opacity-50">Trước</button>
    //         <span className="text-sm font-medium">Trang {page + 1} / {totalPages}</span>
    //         <button disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)} className="px-3 py-1 bg-white border rounded shadow-sm text-sm disabled:opacity-50">Sau</button>
    //       </div>
    //     </div>

    //     {/* KHỐI FORM THÊM / SỬA */}
    //     <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
    //       <h3 className="text-xl font-bold mb-4 text-slate-700">{selected ? '📝 Cập nhật Sản phẩm' : '➕ Thêm Sản phẩm mới'}</h3>
    //       <form onSubmit={handleSave} className="space-y-4 text-sm">
    //         <div>
    //           <label className="block text-slate-600 mb-1 font-medium">Mã sản phẩm</label>
    //           <input type="text" value={form.productCode} onChange={e => setForm({...form, productCode: e.target.value})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
    //         </div>
    //         <div>
    //           <label className="block text-slate-600 mb-1 font-medium">Tên sản phẩm</label>
    //           <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
    //         </div>
    //         <div className="grid grid-cols-2 gap-4">
    //           <div>
    //             <label className="block text-slate-600 mb-1 font-medium">Giá ($)</label>
    //             <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: parseFloat(e.target.value)})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
    //           </div>
    //           <div>
    //             <label className="block text-slate-600 mb-1 font-medium">Số lượng</label>
    //             <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: parseInt(e.target.value)})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
    //           </div>
    //         </div>
    //         <div className="pt-2 space-y-2">
    //           <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded transition-colors">Lưu lại</button>
    //           {selected && <button type="button" onClick={resetForm} className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 py-2 rounded transition-colors">Hủy / Chuyển sang thêm mới</button>}
    //         </div>
    //       </form>
    //     </div>

    //   </div>
    //   </div>) : (<div className="h-screen flex flex-col items-center justify-center gap-10">
    //       <h1 className="text-4xl font-bold">Bạn chưa đăng nhập!</h1>
    //       <button
    //         className="bg-btn-primary text-white px-4 py-2 rounded cursor-pointer"
    //         onClick={() => navigate("/login")}
    //       >
    //         Đăng nhập
    //       </button>
    //     </div>)}      
    // </div>

    <div className="min-h-screen bg-slate-50 text-slate-800">
        <Navbar />
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* KHỐI DANH SÁCH */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-4 text-slate-700">📦 Danh sách Sản phẩm</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-sm uppercase">
                  <th className="p-3 border-b">Mã SP</th>
                  <th className="p-3 border-b">Tên sản phẩm</th>
                  <th className="p-3 border-b">Giá</th>
                  <th className="p-3 border-b">SL</th>
                  <th className="p-3 border-b text-center">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-semibold text-blue-600">{p.productCode}</td>
                    <td className="p-3">{p.name}</td>
                    <td className="p-3 text-emerald-600 font-medium">${p.price}</td>
                    <td className="p-3">{p.quantity}</td>
                    <td className="p-3 text-center space-x-2">
                      <button onClick={() => handleEditSelect(p)} className="bg-amber-500 text-white px-2.5 py-1 rounded text-xs hover:bg-amber-600">Sửa / Xem</button>
                      <button onClick={() => handleDelete(p.id)} className="bg-red-500 text-white px-2.5 py-1 rounded text-xs hover:bg-red-600">Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* THANH PHÂN TRANG */}
          <div className="mt-6 flex justify-between items-center bg-slate-50 p-3 rounded border">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 bg-white border rounded shadow-sm text-sm disabled:opacity-50">Trước</button>
            <span className="text-sm font-medium">Trang {page} / {totalPages}</span>
            <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1 bg-white border rounded shadow-sm text-sm disabled:opacity-50">Sau</button>
          </div>
        </div>

        {/* KHỐI FORM THÊM / SỬA */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
          <h3 className="text-xl font-bold mb-4 text-slate-700">{selected ? '📝 Cập nhật Sản phẩm' : '➕ Thêm Sản phẩm mới'}</h3>
          <form onSubmit={handleSave} className="space-y-4 text-sm">
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Mã sản phẩm</label>
              <input type="text" value={form.productCode} onChange={e => setForm({...form, productCode: e.target.value})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Tên sản phẩm</label>
              <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Giá ($)</label>
                <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: parseFloat(e.target.value)})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Số lượng</label>
                <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: parseInt(e.target.value)})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Danh mục</label>
              <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white">
                {categoriesList.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Vị trí kho</label>
              <select value={form.warehouseId} onChange={e => setForm({...form, warehouseId: e.target.value})} required className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white">
                {warehousesList.map(wh => (
                  <option key={wh.id} value={wh.id}>{wh.name} ({wh.location})</option>
                ))}
              </select>
            </div>
            <div className="pt-2 space-y-2">
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded transition-colors">Lưu lại</button>
              {selected && <button type="button" onClick={resetForm} className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 py-2 rounded transition-colors">Hủy / Chuyển sang thêm mới</button>}
            </div>
          </form>
        </div>

      </div>
      </div>
  );
};

export default Products;