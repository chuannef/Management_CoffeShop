import { Link } from 'react-router-dom';

function Dashboard({ user }) {
  return (
    <div className="container">
      <div className="card">
        <h2>✨ Chào mừng đến với Cafe Management System</h2>
        <p style={{ fontSize: '1.15rem', color: '#6b7280', marginTop: '1rem', lineHeight: '1.6' }}>
          Xin chào <strong style={{ color: '#667eea' }}>{user.username}</strong>, bạn đang đăng nhập với vai trò <span className="badge badge-info">{user.role}</span>
        </p>
        
        {user.role === 'ADMIN' ? (
          <div style={{ marginTop: '2.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#1f2937', fontSize: '1.4rem' }}>🔑 Bảng điều khiển Admin</h3>
            <div className="grid grid-2" style={{ marginTop: '1.5rem' }}>
              <Link to="/menu" className="dashboard-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1f2937' }}>Quản lý Menu</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.5' }}>Thêm, sửa, xóa các món ăn và đồ uống trong thực đơn</p>
              </Link>
              
              <Link to="/tables" className="dashboard-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🪑</div>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1f2937' }}>Quản lý Bàn</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.5' }}>Tạo và quản lý các bàn trong quán cafe</p>
              </Link>
              
              <Link to="/bookings" className="dashboard-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1f2937' }}>Quản lý Đặt bàn</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.5' }}>Xem và cập nhật trạng thái các đơn đặt bàn</p>
              </Link>
              
              <Link to="/reports" className="dashboard-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1f2937' }}>Báo cáo & Thống kê</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.5' }}>Xem doanh thu và số lượng khách theo ngày</p>
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '2.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#1f2937', fontSize: '1.4rem' }}>🎯 Dịch vụ dành cho bạn</h3>
            <div className="grid grid-2" style={{ marginTop: '1.5rem' }}>
              <Link to="/book" className="dashboard-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1f2937' }}>Đặt bàn mới</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.5' }}>Chọn bàn trống và order món yêu thích của bạn</p>
              </Link>
              
              <Link to="/my-bookings" className="dashboard-card">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1f2937' }}>Đơn của tôi</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.5' }}>Xem đơn đặt, thêm/bỏ món và thanh toán</p>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
