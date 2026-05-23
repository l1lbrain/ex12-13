import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center gap-10">
      <h1 className="text-4xl font-bold">Trang không tồn tại</h1>
      <button
        className="bg-btn-primary text-white px-4 py-2 rounded cursor-pointer"
        onClick={() => {
          navigate("/products");
        }}
      >
        Trở về trang chủ
      </button>
    </div>
  );
};

export default NotFound;