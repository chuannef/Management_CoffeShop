import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookingAPI, menuAPI } from '../services/api';

function MyBookings({ user }) {
  const [bookings, setBookings] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    // Update countdown every second
    const interval = setInterval(() => {
      const newTimeRemaining = {};
      bookings.forEach(booking => {
        if (booking.status === 'PENDING') {
          const bookingTime = new Date(booking.bookingTime);
          const expiryTime = new Date(bookingTime.getTime() + 300000); // +5 minutes
          const now = new Date();
          const remaining = Math.max(0, Math.floor((expiryTime - now) / 1000));
          newTimeRemaining[booking.id] = remaining;
        }
      });
      setTimeRemaining(newTimeRemaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [bookings]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [bookingsRes, menuRes] = await Promise.all([
        bookingAPI.getUserBookings(user.id),
        menuAPI.getAvailable()
      ]);
      // Chỉ lấy booking đang PENDING hoặc CONFIRMED
      const activeBookings = bookingsRes.data.filter(
        b => b.status === 'PENDING' || b.status === 'CONFIRMED'
      );
      setBookings(activeBookings);
      setMenuItems(menuRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItemToBooking = async (bookingId, menuItem) => {
    try {
      const booking = bookings.find(b => b.id === bookingId);
      const existingItem = booking.orderItems.find(i => i.menuItemId === menuItem.id);
      
      let updatedItems;
      if (existingItem) {
        // Tăng số lượng
        updatedItems = booking.orderItems.map(item =>
          item.menuItemId === menuItem.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
            : item
        );
      } else {
        // Thêm món mới
        updatedItems = [
          ...booking.orderItems,
          {
            menuItemId: menuItem.id,
            menuItemName: menuItem.name,
            quantity: 1,
            price: menuItem.price,
            subtotal: menuItem.price
          }
        ];
      }

      await bookingAPI.updateBooking(bookingId, {
        ...booking,
        orderItems: updatedItems
      });

      loadData();
      setShowAddMenu(false);
      alert('Đã thêm món thành công!');
    } catch (error) {
      alert('Lỗi khi thêm món: ' + (error.response?.data?.message || error.message));
    }
  };

  const removeItemFromBooking = async (bookingId, menuItemId) => {
    if (!window.confirm('Bạn có chắc muốn xóa món này?')) return;

    try {
      const booking = bookings.find(b => b.id === bookingId);
      const updatedItems = booking.orderItems.filter(
        item => item.menuItemId !== menuItemId
      );

      if (updatedItems.length === 0) {
        alert('Không thể xóa hết món. Phải có ít nhất 1 món!');
        return;
      }

      await bookingAPI.updateBooking(bookingId, {
        ...booking,
        orderItems: updatedItems
      });

      loadData();
      alert('Đã xóa món thành công!');
    } catch (error) {
      alert('Lỗi khi xóa món: ' + (error.response?.data?.message || error.message));
    }
  };

  const updateItemQuantity = async (bookingId, menuItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItemFromBooking(bookingId, menuItemId);
      return;
    }

    try {
      const booking = bookings.find(b => b.id === bookingId);
      const updatedItems = booking.orderItems.map(item =>
        item.menuItemId === menuItemId
          ? { ...item, quantity: newQuantity, subtotal: newQuantity * item.price }
          : item
      );

      await bookingAPI.updateBooking(bookingId, {
        ...booking,
        orderItems: updatedItems
      });

      loadData();
    } catch (error) {
      alert('Lỗi khi cập nhật: ' + (error.response?.data?.message || error.message));
    }
  };

  const completeBooking = async (bookingId) => {
    if (!window.confirm('Xác nhận thanh toán và hoàn thành đơn hàng?')) return;

    try {
      await bookingAPI.completeBooking(bookingId);
      alert('Thanh toán thành công! Cảm ơn bạn đã sử dụng dịch vụ.');
      loadData();
    } catch (error) {
      alert('Lỗi thanh toán: ' + (error.response?.data?.message || error.message));
    }
  };

  const cancelBooking = async (bookingId) => {
    if (!window.confirm('Bạn có chắc muốn hủy đơn này?')) return;

    try {
      await bookingAPI.cancelBooking(bookingId);
      alert('Đã hủy đơn thành công!');
      loadData();
    } catch (error) {
      alert('Lỗi khi hủy: ' + (error.response?.data?.message || error.message));
    }
  };

  const formatTimeRemaining = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: { class: 'badge-warning', text: 'Chờ xác nhận' },
      CONFIRMED: { class: 'badge-success', text: 'Đã xác nhận' },
      COMPLETED: { class: 'badge-info', text: 'Hoàn thành' },
      CANCELLED: { class: 'badge-danger', text: 'Đã hủy' }
    };
    const badge = badges[status] || badges.PENDING;
    return <span className={`badge ${badge.class}`}>{badge.text}</span>;
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Bàn Đã Đặt Của Bạn</h2>

        {bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#718096' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
            <p>Bạn chưa có đơn đặt bàn nào đang hoạt động.</p>
            <Link to="/book" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Đặt bàn ngay
            </Link>
          </div>
        ) : (
          <div style={{ marginTop: '2rem' }}>
            {bookings.map((booking) => (
              <div key={booking.id} className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ marginBottom: '0.5rem' }}>
                      Bàn số {booking.table.tableNumber}
                      <span style={{ marginLeft: '1rem' }}>{getStatusBadge(booking.status)}</span>
                      {booking.status === 'PENDING' && timeRemaining[booking.id] !== undefined && (
                        <span style={{ 
                          marginLeft: '1rem',
                          padding: '0.3rem 0.8rem',
                          background: timeRemaining[booking.id] < 60 ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '0.85rem',
                          fontWeight: '600'
                        }}>
                          ⏱️ {formatTimeRemaining(timeRemaining[booking.id])}
                        </span>
                      )}
                    </h3>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                      Đặt lúc: {new Date(booking.bookingTime).toLocaleString('vi-VN')}
                      {booking.status === 'PENDING' && (
                        <span style={{ color: '#f59e0b', marginLeft: '1rem', fontWeight: '600' }}>
                          ⚠️ Chờ xác nhận - Tự động hủy sau 5 phút
                        </span>
                      )}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => {
                        setSelectedBooking(booking);
                        setShowAddMenu(true);
                      }}
                      className="btn btn-primary"
                      disabled={booking.status !== 'CONFIRMED'}
                    >
                      + Thêm món
                    </button>
                    <button
                      onClick={() => completeBooking(booking.id)}
                      className="btn btn-success"
                    >
                      💳 Thanh toán
                    </button>
                    <button
                      onClick={() => cancelBooking(booking.id)}
                      className="btn btn-danger"
                    >
                      ✕ Hủy
                    </button>
                  </div>
                </div>

                {booking.notes && (
                  <div style={{ background: '#f7fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    <strong>Ghi chú:</strong> {booking.notes}
                  </div>
                )}

                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Món</th>
                        <th>Đơn giá</th>
                        <th style={{ width: '150px' }}>Số lượng</th>
                        <th>Thành tiền</th>
                        <th>Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {booking.orderItems.map((item, index) => (
                        <tr key={index}>
                          <td>{item.menuItemName}</td>
                          <td>{item.price?.toLocaleString()} đ</td>
                          <td>
                            {booking.status === 'CONFIRMED' ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <button
                                  onClick={() => updateItemQuantity(booking.id, item.menuItemId, item.quantity - 1)}
                                  className="btn btn-secondary"
                                  style={{ padding: '0.3rem 0.8rem' }}
                                >
                                  -
                                </button>
                                <input
                                  type="number"
                                  value={item.quantity}
                                  onChange={(e) => updateItemQuantity(booking.id, item.menuItemId, parseInt(e.target.value) || 1)}
                                  style={{ width: '60px', textAlign: 'center' }}
                                  min="1"
                                />
                                <button
                                  onClick={() => updateItemQuantity(booking.id, item.menuItemId, item.quantity + 1)}
                                  className="btn btn-primary"
                                  style={{ padding: '0.3rem 0.8rem' }}
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <span>{item.quantity}</span>
                            )}
                          </td>
                          <td style={{ fontWeight: '600' }}>{item.subtotal?.toLocaleString()} đ</td>
                          <td>
                            {booking.status === 'CONFIRMED' && (
                              <button
                                onClick={() => removeItemFromBooking(booking.id, item.menuItemId)}
                                className="btn btn-danger"
                              >
                                Xóa
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                      <tr style={{ background: '#f7fafc' }}>
                        <td colSpan="3" style={{ textAlign: 'right', fontWeight: '700', fontSize: '1.1rem' }}>
                          Tổng cộng:
                        </td>
                        <td colSpan="2" style={{ fontWeight: '700', color: '#667eea', fontSize: '1.3rem' }}>
                          {booking.totalAmount?.toLocaleString()} đ
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal thêm món */}
        {showAddMenu && selectedBooking && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '15px',
              padding: '2rem',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '80vh',
              overflow: 'auto'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Thêm món vào bàn {selectedBooking.table.tableNumber}</h3>
                <button
                  onClick={() => {
                    setShowAddMenu(false);
                    setSelectedBooking(null);
                  }}
                  className="btn btn-danger"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-3">
                {menuItems.map((item) => (
                  <div key={item.id} className="menu-item">
                    {item.imageUrl && (
                      <img 
                        src={item.imageUrl} 
                        alt={item.name}
                        style={{ 
                          width: '100%', 
                          height: '150px', 
                          objectFit: 'cover', 
                          borderRadius: '8px',
                          marginBottom: '1rem'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
                    <h4>{item.name}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#718096' }}>{item.description}</p>
                    <div className="price" style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>
                      {item.price?.toLocaleString()} đ
                    </div>
                    <button
                      onClick={() => addItemToBooking(selectedBooking.id, item)}
                      className="btn btn-primary"
                      style={{ width: '100%', fontSize: '0.9rem' }}
                    >
                      + Thêm
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
