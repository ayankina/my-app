import { useState, useEffect } from 'react';

export default function App() {
  // БУЛ ЖЕРГЕ ӨЗҮҢҮЗДҮН ФОНДУН ССЫЛКАСЫН КОЮҢУЗ:
  const backgroundImageURL = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1500";

  const [foods, setFoods] = useState(() => {
    const saved = localStorage.getItem('myFoods');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Той Плов", price: 280, category: "Негизги тамактар", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" },
      { id: 2, name: "Чизбургер", price: 220, category: "Фастфуд", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400" }
    ];
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Баары");
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderStatus, setOrderStatus] = useState("");
  const [quantities, setQuantities] = useState({});

  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newImg, setNewImg] = useState('');
  const [newCat, setNewCat] = useState('Негизги тамактар');

  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    localStorage.setItem('myFoods', JSON.stringify(foods));
  }, [foods]);

  const addFood = (e) => {
    e.preventDefault();
    if (!newName || !newPrice) return alert("Маалыматтарды толтуруңуз!");
    setFoods([...foods, { id: Date.now(), name: newName, price: Number(newPrice), category: newCat, img: newImg || "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=300" }]);
    setNewName(''); setNewPrice(''); setNewImg('');
  };

  const handleQtyChange = (id, delta) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, (prev[id] || 1) + delta) }));
  };

  const addToCart = (food) => {
    const qty = quantities[food.id] || 1;
    const exists = cart.find(item => item.id === food.id);
    if (exists) {
      setCart(cart.map(item => item.id === food.id ? { ...item, qty: item.qty + qty } : item));
    } else {
      setCart([...cart, { ...food, qty: qty }]);
    }
    setQuantities(prev => ({ ...prev, [food.id]: 1 }));
  };

  const sendOrder = () => {
    if (cart.length === 0 || !customerName) return alert("Атыңызды жазыңыз!");
    const myNumber = "996707943434";
    let msg = `🌟 *AYAN CAFE - ЗАКАЗ*\n👤 Кардар: ${customerName}\n📍 Дарек: ${address || '-'}\n\n`;
    cart.forEach((item, i) => msg += `${i+1}. ${item.name} x${item.qty} = ${item.price * item.qty} сом\n`);
    msg += `\n💰 ЖАЛПЫ: ${cart.reduce((a, b) => a + (b.price * b.qty), 0)} сом`;
    window.open(`https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`, "_blank");
    setCart([]); setShowSuccess(true);
    setOrderStatus("Заказ кабыл алынды...");
    setTimeout(() => setOrderStatus("Даярдалууда... 🔥"), 3000);
    setTimeout(() => setOrderStatus("Жолдо кетти... 🛵"), 7000);
  };

  return (
    <div className="app-container">
      {/* СИЗ КОЙГОН ФОН УШУЛ ЖЕРДЕ ИШТЕЙТ */}
      <div className="custom-bg" style={{ backgroundImage: `url(${backgroundImageURL})` }}></div>
      <div className="bg-dim"></div>
      
      <div className="overlay">
        {showSuccess && (
          <div className="modal-overlay">
            <div className="success-modal">
              <h2>Рахмат! 🎉</h2>
              <p className="status-text">{orderStatus}</p>
              <div className="bar"><div className="fill"></div></div>
              <button onClick={() => setShowSuccess(false)}>Жабуу</button>
            </div>
          </div>
        )}

        <header className="header">
          <div className="logo-area">
            <h1>AYAN</h1>
            <p>Даамдын мекени</p>
          </div>
          <button onClick={() => setIsAdmin(!isAdmin)} className="admin-btn">
            {isAdmin ? "МЕНЮ" : "⚙️ АДМИН"}
          </button>
        </header>

        <main>
          {isAdmin && (
            <div className="admin-panel animate-in">
              <h3>Тамак кошуу</h3>
              <form onSubmit={addFood}>
                <input placeholder="Аты" value={newName} onChange={e => setNewName(e.target.value)} />
                <input placeholder="Баасы" type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)} />
                <input placeholder="Сүрөт URL" value={newImg} onChange={e => setNewImg(e.target.value)} />
                <select value={newCat} onChange={e => setNewCat(e.target.value)}>
                  <option>Негизги тамактар</option><option>Фастфуд</option>
                  <option>Десерт</option><option>Суусундук</option><option>Салат</option>
                </select>
                <button type="submit" className="add-btn">Кошуу</button>
              </form>
            </div>
          )}

          <nav className="cat-nav">
            {["Баары", "Негизги тамактар", "Фастфуд", "Десерт", "Суусундук", "Салат"].map(cat => (
              <button key={cat} className={selectedCategory === cat ? 'active' : ''} onClick={() => setSelectedCategory(cat)}>{cat}</button>
            ))}
          </nav>

          <div className="menu-grid">
            {foods.filter(f => selectedCategory === "Баары" || f.category === selectedCategory).map(food => (
              <div key={food.id} className="food-card">
                <img src={food.img} alt="" />
                <div className="info">
                  <h3>{food.name}</h3>
                  <p className="price">{food.price} сом</p>
                  
                  {!isAdmin && (
                    <div className="qty-box">
                      <button onClick={() => handleQtyChange(food.id, -1)}>−</button>
                      <span>{quantities[food.id] || 1} шт</span>
                      <button onClick={() => handleQtyChange(food.id, 1)}>+</button>
                    </div>
                  )}

                  {isAdmin ? (
                    <button onClick={() => setFoods(foods.filter(x => x.id !== food.id))} className="del-btn">Өчүрүү</button>
                  ) : (
                    <button onClick={() => addToCart(food)} className="buy-btn">Себетке кош</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>

        {!isAdmin && cart.length > 0 && (
          <div className="checkout-bar animate-up">
            <h3>🛒 Заказ бериңиз</h3>
            <input placeholder="Атыңыз" value={customerName} onChange={e => setCustomerName(e.target.value)} />
            <input placeholder="Дарек" value={address} onChange={e => setAddress(e.target.value)} />
            <button onClick={sendOrder} className="wa-btn">Жөнөтүү: {cart.reduce((a, b) => a + (b.price * b.qty), 0)} сом</button>
          </div>
        )}
      </div>

      <style>{`
        .app-container { min-height: 100vh; position: relative; font-family: 'Poppins', sans-serif; color: white; }
        
        .custom-bg { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-size: cover; background-position: center; z-index: -2; }
        .bg-dim { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: -1; }

        .overlay { padding: 15px; max-width: 1000px; margin: 0 auto; }
        .header { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid rgba(255,255,255,0.2); margin-bottom: 20px; }
        .logo-area h1 { margin: 0; font-size: 2.2rem; color: #f1c40f; letter-spacing: 2px; }
        .logo-area p { margin: 0; font-size: 0.9rem; font-style: italic; opacity: 0.8; }
        .admin-btn { background: rgba(255,255,255,0.1); border: 1px solid #f1c40f; color: white; padding: 8px 15px; border-radius: 10px; cursor: pointer; }

        .admin-panel { background: rgba(0,0,0,0.8); padding: 20px; border-radius: 20px; border: 1px solid #f1c40f; margin-bottom: 20px; }
        .admin-panel input, select { width: 100%; padding: 10px; margin-bottom: 10px; border-radius: 10px; border: none; background: #333; color: white; box-sizing: border-box; }
        .add-btn { width: 100%; padding: 10px; background: #27ae60; color: white; border: none; border-radius: 10px; font-weight: bold; cursor: pointer; }

        .cat-nav { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 20px; scrollbar-width: none; }
        .cat-nav button { padding: 8px 18px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: white; cursor: pointer; white-space: nowrap; }
        .cat-nav button.active { background: #f1c40f; color: black; font-weight: bold; }

        .menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; padding-bottom: 150px; }
        .food-card { background: rgba(255,255,255,0.1); border-radius: 25px; overflow: hidden; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); }
        .food-card img { width: 100%; height: 160px; object-fit: cover; }
        .info { padding: 15px; text-align: center; }
        .price { color: #2ecc71; font-size: 1.4rem; font-weight: bold; margin: 10px 0; }
        
        .qty-box { display: flex; justify-content: center; align-items: center; gap: 10px; margin-bottom: 15px; }
        .qty-box button { width: 30px; height: 30px; border-radius: 50%; border: none; background: #f1c40f; color: black; font-weight: bold; cursor: pointer; }
        .buy-btn { width: 100%; background: #f1c40f; color: black; border: none; padding: 12px; border-radius: 15px; font-weight: bold; cursor: pointer; }
        .del-btn { width: 100%; background: #e74c3c; border: none; padding: 10px; border-radius: 15px; color: white; cursor: pointer; }

        .checkout-bar { position: fixed; bottom: 15px; right: 15px; width: 340px; background: #1c1c1c; padding: 20px; border-radius: 25px; border: 1px solid #f1c40f; box-shadow: 0 10px 40px rgba(0,0,0,0.7); z-index: 1000; }
        .checkout-bar input { width: 100%; padding: 10px; margin-bottom: 10px; border-radius: 10px; border: none; background: #333; color: white; box-sizing: border-box; }
        .wa-btn { width: 100%; background: #27ae60; color: white; padding: 12px; border-radius: 15px; font-weight: bold; border: none; cursor: pointer; }

        .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center; z-index: 2000; }
        .success-modal { background: white; color: black; padding: 30px; border-radius: 30px; text-align: center; width: 85%; max-width: 350px; }
        .status-text { color: #f39c12; font-weight: bold; font-size: 1.2rem; margin: 15px 0; }
        .bar { height: 8px; background: #eee; border-radius: 4px; overflow: hidden; }
        .fill { width: 0%; height: 100%; background: #2ecc71; animation: grow 10s linear forwards; }
        @keyframes grow { to { width: 100%; } }

        @keyframes up { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-up { animation: up 0.4s ease-out; }
        @media (max-width: 600px) { .checkout-bar { width: 92%; left: 4%; bottom: 10px; } }
      `}</style>
    </div>
  );
}