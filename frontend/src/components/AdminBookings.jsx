import { useState, useEffect } from 'react';
import { bookingAPI } from '../services/api';

function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await bookingAPI.getAll();
      setBookings(response.data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await bookingAPI.updateStatus(id, status);
      loadBookings();
    } catch (error) {
      console.error('Error updating booking status:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: 'badge-warning',
      CONFIRMED: 'badge-info',
      SERVING: 'badge-warning',
      COMPLETED: 'badge-success',
      CANCELLED: 'badge-danger'
    };
    return badges[status] || 'badge-info';
  };

  const getStatusText = (status) => {
    const texts = {
      PENDING: 'Đang chờ',
      CONFIRMED: 'Đã xác nhận',
      SERVING: 'Đang phục vụ',
      COMPLETED: 'Hoàn thành',
      CANCELLED: 'Đã hủy'
    };
    return texts[status] || status;
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Quản lý Đặt bàn</h2>

        <div style={{ marginTop: '2rem' }}>
          {bookings.map((booking) => (
            <div key={booking.id} className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h3>Bàn {booking.table?.tableNumber}</h3>
                  <p><strong>Khách hàng:</strong> {booking.user?.username}</p>
                  <p><strong>Thời gian:</strong> {new Date(booking.bookingTime).toLocaleString('vi-VN')}</p>
                  {booking.notes && <p><strong>Ghi chú:</strong> {booking.notes}</p>}
                </div>
                <div>
                  <span className={`badge ${getStatusBadge(booking.status)}`}>
                    {getStatusText(booking.status)}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <h4>Chi tiết order:</h4>
                <table style={{ width: '100%', marginTop: '0.5rem' }}>
                  <thead>
                    <tr>
                      <th>Món</th>
                      <th>Số lượng</th>
                      <th>Đơn giá</th>
                      <th>Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {booking.orderItems?.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.menuItemName}</td>
                        <td>{item.quantity}</td>
                        <td>{item.price?.toLocaleString()} đ</td>
                        <td>{item.subtotal?.toLocaleString()} đ</td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan="3" style={{ textAlign: 'right', fontWeight: '700' }}>
                        Tổng cộng:
                      </td>
                      <td style={{ fontWeight: '700', color: '#667eea' }}>
                        {booking.totalAmount?.toLocaleString()} đ
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <label style={{ marginRight: '1rem' }}>Cập nhật trạng thái:</label>
                <select
                  value={booking.status}
                  onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                  style={{ padding: '0.5rem', borderRadius: '5px' }}
                >
                  <option value="PENDING">Đang chờ</option>
                  <option value="CONFIRMED">Đã xác nhận</option>
                  <option value="SERVING">Đang phục vụ</option>
                  <option value="COMPLETED">Hoàn thành</option>
                  <option value="CANCELLED">Đã hủy</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminBookings;
