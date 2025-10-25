import { useState, useEffect } from 'react';
import { tableAPI } from '../services/api';

function TableManagement() {
  const [tables, setTables] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tableNumber: '',
    capacity: '',
    status: 'AVAILABLE'
  });

  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    try {
      const response = await tableAPI.getAll();
      setTables(response.data);
    } catch (error) {
      console.error('Error loading tables:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await tableAPI.create(formData);
      loadTables();
      resetForm();
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi tạo bàn');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await tableAPI.updateStatus(id, status);
      loadTables();
    } catch (error) {
      console.error('Error updating table status:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa bàn này?')) {
      try {
        await tableAPI.delete(id);
        loadTables();
      } catch (error) {
        console.error('Error deleting table:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({ tableNumber: '', capacity: '', status: 'AVAILABLE' });
    setShowForm(false);
  };

  const getStatusBadge = (status) => {
    const badges = {
      AVAILABLE: 'badge-success',
      OCCUPIED: 'badge-warning',
      RESERVED: 'badge-info',
      PAID: 'badge-danger'
    };
    return badges[status] || 'badge-info';
  };

  const getStatusText = (status) => {
    const texts = {
      AVAILABLE: 'Còn trống',
      OCCUPIED: 'Có khách',
      RESERVED: 'Đã đặt',
      PAID: 'Đã thanh toán'
    };
    return texts[status] || status;
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Quản lý Bàn</h2>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? 'Hủy' : '+ Thêm bàn mới'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
            <div className="grid grid-3">
              <div className="form-group">
                <label>Số bàn</label>
                <input
                  type="number"
                  value={formData.tableNumber}
                  onChange={(e) => setFormData({ ...formData, tableNumber: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Sức chứa (người)</label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Trạng thái</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="AVAILABLE">Còn trống</option>
                  <option value="OCCUPIED">Có khách</option>
                  <option value="RESERVED">Đã đặt</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">Thêm bàn</button>
          </form>
        )}

        <div className="table-container" style={{ marginTop: '2rem' }}>
          <table>
            <thead>
              <tr>
                <th>Số bàn</th>
                <th>Sức chứa</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {tables.map((table) => (
                <tr key={table.id}>
                  <td>Bàn {table.tableNumber}</td>
                  <td>{table.capacity} người</td>
                  <td>
                    <span className={`badge ${getStatusBadge(table.status)}`}>
                      {getStatusText(table.status)}
                    </span>
                  </td>
                  <td>
                    <select
                      value={table.status}
                      onChange={(e) => handleStatusChange(table.id, e.target.value)}
                      style={{ marginRight: '0.5rem' }}
                    >
                      <option value="AVAILABLE">Còn trống</option>
                      <option value="OCCUPIED">Có khách</option>
                      <option value="RESERVED">Đã đặt</option>
                      <option value="PAID">Đã thanh toán</option>
                    </select>
                    <button onClick={() => handleDelete(table.id)} className="btn btn-danger">
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TableManagement;
