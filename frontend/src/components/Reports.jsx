import { useState } from 'react';
import { bookingAPI } from '../services/api';

function Reports() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [report, setReport] = useState(null);

  const loadReport = async () => {
    try {
      const response = await bookingAPI.getDailyReport(selectedDate);
      setReport(response.data);
    } catch (error) {
      console.error('Error loading report:', error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Báo cáo Thống kê</h2>

        <div style={{ marginTop: '2rem' }}>
          <div className="form-group">
            <label>Chọn ngày</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ flex: 1 }}
              />
              <button onClick={loadReport} className="btn btn-primary">
                Xem báo cáo
              </button>
            </div>
          </div>
        </div>

        {report && (
          <div style={{ marginTop: '2rem' }}>
            <div className="grid grid-4">
              <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                <h3 style={{ color: 'white' }}>Tổng khách</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '1rem' }}>
                  {report.totalCustomers}
                </div>
              </div>

              <div className="card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
                <h3 style={{ color: 'white' }}>Tổng đơn</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '1rem' }}>
                  {report.totalBookings}
                </div>
              </div>

              <div className="card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
                <h3 style={{ color: 'white' }}>Đơn hoàn thành</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '1rem' }}>
                  {report.completedBookings}
                </div>
              </div>

              <div className="card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
                <h3 style={{ color: 'white' }}>Doanh thu</h3>
                <div style={{ fontSize: '1.8rem', fontWeight: '700', marginTop: '1rem' }}>
                  {report.totalRevenue?.toLocaleString()} đ
                </div>
              </div>
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
              <h3>Thông tin chi tiết</h3>
              <table style={{ marginTop: '1rem' }}>
                <tbody>
                  <tr>
                    <td><strong>Ngày báo cáo:</strong></td>
                    <td>{new Date(report.date).toLocaleDateString('vi-VN')}</td>
                  </tr>
                  <tr>
                    <td><strong>Tổng số khách:</strong></td>
                    <td>{report.totalCustomers} khách</td>
                  </tr>
                  <tr>
                    <td><strong>Tổng số đơn đặt bàn:</strong></td>
                    <td>{report.totalBookings} đơn</td>
                  </tr>
                  <tr>
                    <td><strong>Số đơn hoàn thành:</strong></td>
                    <td>{report.completedBookings} đơn</td>
                  </tr>
                  <tr>
                    <td><strong>Tỷ lệ hoàn thành:</strong></td>
                    <td>
                      {report.totalBookings > 0 
                        ? ((report.completedBookings / report.totalBookings) * 100).toFixed(1)
                        : 0}%
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Tổng doanh thu:</strong></td>
                    <td style={{ color: '#667eea', fontWeight: '700', fontSize: '1.2rem' }}>
                      {report.totalRevenue?.toLocaleString()} đ
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Doanh thu trung bình/đơn:</strong></td>
                    <td>
                      {report.completedBookings > 0
                        ? (report.totalRevenue / report.completedBookings).toLocaleString()
                        : 0} đ
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;
