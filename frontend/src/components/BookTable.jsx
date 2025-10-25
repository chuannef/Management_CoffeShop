import { useState, useEffect } from 'react';
import { tableAPI, menuAPI, bookingAPI } from '../services/api';

function BookTable({ user }) {
  const [tables, setTables] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [cart, setCart] = useState([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tablesRes, menuRes] = await Promise.all([
        tableAPI.getAvailable(),
        menuAPI.getAvailable()
      ]);
      setTables(tablesRes.data);
      setMenuItems(menuRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const addToCart = (item) => {
    const existing = cart.find(c => c.menuItemId === item.id);
    if (existing) {
      setCart(cart.map(c => 
        c.menuItemId === item.id 
          ? { ...c, quantity: c.quantity + 1, subtotal: (c.quantity + 1) * c.price }
          : c
      ));
    } else {
      setCart([...cart, {
        menuItemId: item.id,
        menuItemName: item.name,
        quantity: 1,
        price: item.price,
        subtotal: item.price
      }]);
    }
  };

  const removeFromCart = (menuItemId) => {
    setCart(cart.filter(c => c.menuItemId !== menuItemId));
  };

  const updateQuantity = (menuItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(menuItemId);
      return;
    }
    setCart(cart.map(c => 
      c.menuItemId === menuItemId 
        ? { ...c, quantity, subtotal: quantity * c.price }
        : c
    ));
  };

  const getTotalAmount = () => {
    return cart.reduce((sum, item) => sum + item.subtotal, 0);
  };

  const handleBooking = async () => {
    if (!selectedTable) {
      alert('Vui lòng chọn bàn');
      return;
    }
    if (cart.length === 0) {
      alert('Vui lòng chọn món');
      return;
    }

    try {
      const bookingData = {
        user: { id: user.id },
        table: { id: selectedTable.id },
        orderItems: cart,
        notes
      };
      
      await bookingAPI.create(bookingData);
      alert('Đặt bàn thành công!');
      
      // Reset
      setSelectedTable(null);
      setCart([]);
      setNotes('');
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi đặt bàn');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Đặt Bàn</h2>

        <h3 style={{ marginTop: '2rem' }}>1. Chọn bàn</h3>
        <div className="grid grid-4" style={{ marginTop: '1rem' }}>
          {tables.map((table) => (
            <div
              key={table.id}
              onClick={() => setSelectedTable(table)}
              style={{
                padding: '1.5rem',
                border: selectedTable?.id === table.id ? '3px solid #667eea' : '2px solid #e2e8f0',
                borderRadius: '10px',
                cursor: 'pointer',
                textAlign: 'center',
                background: selectedTable?.id === table.id ? '#f0f4ff' : 'white'
              }}
            >
              <div style={{ fontSize: '2rem' }}>🪑</div>
              <div style={{ fontWeight: '600', marginTop: '0.5rem' }}>Bàn {table.tableNumber}</div>
              <div style={{ color: '#718096' }}>{table.capacity} người</div>
            </div>
          ))}
        </div>

        <h3 style={{ marginTop: '2rem' }}>2. Chọn món</h3>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          {menuItems.map((item) => (
            <div key={item.id} className="menu-item">
              {item.imageUrl && (
                <img 
                  src={item.imageUrl} 
                  alt={item.name}
                  style={{ 
                    width: '100%', 
                    height: '180px', 
                    objectFit: 'cover', 
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <h3>{item.name}</h3>
              <p style={{ color: '#718096', fontSize: '0.9rem' }}>{item.description}</p>
              <div className="price" style={{ fontSize: '1.3rem', fontWeight: '700', color: '#667eea' }}>
                {item.price?.toLocaleString()} đ
              </div>
              <button
                onClick={() => addToCart(item)}
                className="btn btn-primary"
                style={{ marginTop: '1rem', width: '100%' }}
              >
                + Thêm vào giỏ
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <>
            <h3 style={{ marginTop: '2rem' }}>3. Giỏ hàng</h3>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Món</th>
                    <th>Đơn giá</th>
                    <th>Số lượng</th>
                    <th>Thành tiền</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.menuItemId}>
                      <td>{item.menuItemName}</td>
                      <td>{item.price?.toLocaleString()} đ</td>
                      <td>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.menuItemId, parseInt(e.target.value))}
                          min="1"
                          style={{ width: '80px' }}
                        />
                      </td>
                      <td>{item.subtotal?.toLocaleString()} đ</td>
                      <td>
                        <button
                          onClick={() => removeFromCart(item.menuItemId)}
                          className="btn btn-danger"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'right', fontWeight: '700' }}>Tổng cộng:</td>
                    <td colSpan="2" style={{ fontWeight: '700', color: '#667eea', fontSize: '1.2rem' }}>
                      {getTotalAmount().toLocaleString()} đ
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label>Ghi chú</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
                placeholder="Ghi chú cho đơn hàng..."
              />
            </div>

            <button onClick={handleBooking} className="btn btn-success" style={{ fontSize: '1.2rem' }}>
              Xác nhận đặt bàn
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default BookTable;
