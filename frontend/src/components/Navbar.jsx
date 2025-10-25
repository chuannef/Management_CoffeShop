import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1>☕ Cafe Management</h1>
        
        <div className="navbar-links">
          <span style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '700',
            fontSize: '1rem'
          }}>
            👋 {user.username}
          </span>
          
          <Link to="/" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
            🏠 Trang chủ
          </Link>
          
          {user.role === 'ADMIN' && (
            <>
              <Link to="/menu" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
                📋 Menu
              </Link>
              <Link to="/tables" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
                🪑 Bàn
              </Link>
              <Link to="/bookings" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
                📝 Đặt bàn
              </Link>
              <Link to="/reports" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
                📊 Báo cáo
              </Link>
            </>
          )}
          
          {user.role === 'USER' && (
            <>
              <Link to="/book" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem' }}>
                🍽️ Đặt bàn
              </Link>
              <Link to="/my-bookings" className="btn btn-success" style={{ padding: '0.6rem 1.5rem' }}>
                📋 Đơn của tôi
              </Link>
            </>
          )}
          
          <button onClick={onLogout} className="btn btn-danger" style={{ padding: '0.6rem 1.5rem' }}>
            🚪 Đăng xuất
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
