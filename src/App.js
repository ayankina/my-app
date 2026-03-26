// import { useState } from 'react';

// export default function MyApp() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount(count + 2);
//   }

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px', backgroundColor: '#84d4e4', padding: '20px', borderRadius: '10px' }}>
//       <h1>Салам, React дүйнөсү!</h1>
//       <p>Бул менин биринчи баскычым:</p>
//       <button onClick={handleClick} style={{ padding: '10px 20px', fontSize: '16px' }}>
//         Басылды {count} жолу
//       </button>
//     </div>
//   );
// }







// import { useState } from 'react';

// export default function MyApp() {
//   // 'count' - бул сан, 'setCount' - санды өзгөртүүчү функция
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount(count + 1);
//   }

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      
//       {/* Шарттуу билдирүү: эгер count 10дон чоң болсо текст өзгөрөт */}
//       <h1>
//         {count > 10 ? "Сиз азаматсыз! 🚀" : "Салам, React дүйнөсү!"}
//       </h1>

//       <p>Төмөнкү баскычты 10 жолудан ашык басып көрүңүз:</p>

//       <button 
//         onClick={handleClick} 
//         style={{ 
//           padding: '15px 30px', 
//           fontSize: '18px', 
//           cursor: 'pointer',
//           borderRadius: '10px',
//           border: 'none',
//           // Түсү 'hotpink' кылып өзгөртүлдү
//           backgroundColor: 'hotpink', 
//           color: 'white',
//           fontWeight: 'bold'
//         }}
//       >
//         Басылды {count} жолу
//       </button>

//       {/* Кошумча: эгер сан 20дан ашса, дагы бир билдирүү чыгат */}
//       {count > 20 && <p style={{ color: 'green', marginTop: '20px' }}>Сиз абдан чыдамкай экенсиз! 😊</p>}
      
//     </div>
//   );
// }










// import { useState, useEffect } from 'react';

// // 1. Бул "FoodItem" деген өзүнчө компонент. Бул жерде PROPS колдонулат.
// // 'name' жана 'price' деген маалыматтар ата-компоненттен келет.
// function FoodItem({ name, price }) {
//   return (
//     <div style={{
//       border: '1px solid #ddd',
//       padding: '10px',
//       margin: '10px auto',
//       width: '200px',
//       borderRadius: '8px',
//       backgroundColor: '#f9f9f9'
//     }}>
//       <h3>{name}</h3>
//       <p>Баасы: <b>{price} сом</b></p>
//     </div>
//   );
// }

// export default function App() {
//   // 2. STATE - Тамактардын тизмесин сактайбыз
//   const [foods, setFoods] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 3. EFFECT - Бул жерде "интернеттен маалымат алып жаткандай" эффект түзөбүз
//   useEffect(() => {
//     // 2 секунддан кийин маалыматтарды тизмеге кошобуз
//     const timer = setTimeout(() => {
//       setFoods([
//         { id: 1, name: 'Плов', price: 250 },
//         { id: 2, name: 'Лагман', price: 220 },
//         { id: 3, name: 'Манты', price: 280 },
//         { id: 4, name: 'Шорпо', price: 200 }
//       ]);
//       setLoading(false); // Жүктөө бүттү
//     }, 2000);

//     return () => clearTimeout(timer); // Тазалоо функциясы
//   }, []);

//   return (
//     <div style={{ textAlign: 'center', fontFamily: 'Arial', marginTop: '40px' }}>
//       <h1>Меню 🍽️</h1>
      
//       {/* Шарттуу көрсөтүү (Loading) */}
//       {loading ? (
//         <p>Маалыматтар жүктөлүп жатат... күтө туруңуз...</p>
//       ) : (
//         <div>
//           <p>Биздин тамактардын тизмеси:</p>
          
//           {/* 4. LISTS - map() функциясы менен тизмени чыгарабыз */}
//           {foods.map((food) => (
//             <FoodItem 
//               key={food.id} 
//               name={food.name} 
//               price={food.price} 
//             />
//           ))}
//         </div>
//       )}

//       <button onClick={() => alert('Заказ кабыл алынды!')} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
//         Заказ берүү
//       </button>
//     </div>
//   );
// }














// import { useState } from 'react';

// // Тамактын компоненти (Props колдонулат)
// function FoodItem({ name, price }) {
//   return (
//     <div style={{
//       border: '1px solid #ddd',
//       padding: '10px',
//       margin: '10px auto',
//       width: '250px',
//       borderRadius: '8px',
//       backgroundColor: '#fff',
//       display: 'flex',
//       justifyContent: 'space-between'
//     }}>
//       <span><b>{name}</b></span>
//       <span style={{ color: 'green' }}>{price} сом</span>
//     </div>
//   );
// }

// export default function App() {
//   // 1. STATE - Тамактардын тизмеси
//   const [foods, setFoods] = useState([
//     { id: 1, name: 'Плов', price: 250 },
//     { id: 2, name: 'Лагман', price: 220 }
//   ]);

//   // 2. STATE - Инпуттардагы текстти сактоо үчүн
//   const [newName, setNewName] = useState('');
//   const [newPrice, setNewPrice] = useState('');

//   // 3. Жаңы тамак кошуу функциясы
//   const addFood = (e) => {
//     e.preventDefault(); // Баракча жаңыланып кетпеши үчүн
//     if (newName === '' || newPrice === '') return; // Бош болсо кошпойт

//     const newFood = {
//       id: Date.now(), // Уникалдуу ID түзүү
//       name: newName,
//       price: newPrice
//     };

//     setFoods([...foods, newFood]); // Эски тизмеге жаңысын кошуу
//     setNewName(''); // Инпутту тазалоо
//     setNewPrice(''); // Инпутту тазалоо
//   };

//   return (
//     <div style={{ textAlign: 'center', fontFamily: 'Arial', marginTop: '40px', backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '20px' }}>
//       <h1>Ашкана Менюсу 🍲</h1>

//       {/* ФОРМА - Жаңы тамак кошуу үчүн */}
//       <form onSubmit={addFood} style={{ marginBottom: '30px', backgroundColor: '#fff', padding: '20px', borderRadius: '10px', display: 'inline-block', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
//         <h3>Жаңы тамак кошуу</h3>
//         <input 
//           type="text" 
//           placeholder="Тамактын аты" 
//           value={newName}
//           onChange={(e) => setNewName(e.target.value)}
//           style={{ padding: '8px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
//         />
//         <input 
//           type="number" 
//           placeholder="Баасы" 
//           value={newPrice}
//           onChange={(e) => setNewPrice(e.target.value)}
//           style={{ padding: '8px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc', width: '80px' }}
//         />
//         <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
//           Кошуу
//         </button>
//       </form>

//       {/* ТИЗМЕ - map() функциясы */}
//       <div>
//         {foods.map((food) => (
//           <FoodItem key={food.id} name={food.name} price={food.price} />
//         ))}
//       </div>
//     </div>
//   );
// }










// import { useState } from 'react';

// // Тамактын компоненти (Бул жерде onDelete функциясы PROPS катары берилет)
// function FoodItem({ id, name, price, onDelete }) {
//   return (
//     <div style={{
//       border: '1px solid #ddd',
//       padding: '12px',
//       margin: '10px auto',
//       width: '300px',
//       borderRadius: '8px',
//       backgroundColor: '#fff',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
//     }}>
//       <div>
//         <b>{name}</b> — <span style={{ color: 'green' }}>{price} сом</span>
//       </div>
      
//       {/* Өчүрүү баскычы */}
//       <button 
//         onClick={() => onDelete(id)} 
//         style={{ 
//           backgroundColor: '#ff4d4f', 
//           color: 'white', 
//           border: 'none', 
//           borderRadius: '4px', 
//           padding: '5px 10px', 
//           cursor: 'pointer' 
//         }}
//       >
//         Өчүрүү
//       </button>
//     </div>
//   );
// }

// export default function App() {
//   const [foods, setFoods] = useState([
//     { id: 1, name: 'Плов', price: 250 },
//     { id: 2, name: 'Лагман', price: 220 },
//     { id: 3, name: 'Манты', price: 280 }
//   ]);

//   const [newName, setNewName] = useState('');
//   const [newPrice, setNewPrice] = useState('');

//   // 1. Кошуу функциясы
//   const addFood = (e) => {
//     e.preventDefault();
//     if (!newName || !newPrice) return;

//     const newFood = {
//       id: Date.now(),
//       name: newName,
//       price: newPrice
//     };

//     setFoods([...foods, newFood]);
//     setNewName('');
//     setNewPrice('');
//   };

//   // 2. Өчүрүү функциясы (FILTER колдонулат)
//   const deleteFood = (id) => {
//     // Тизмеден ошол IDге тең эмес элементтерди гана калтырабыз
//     const updatedFoods = foods.filter(food => food.id !== id);
//     setFoods(updatedFoods);
//   };

//   return (
//     <div style={{ textAlign: 'center', fontFamily: 'Arial', marginTop: '40px', backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '20px' }}>
//       <h1>Ашкана Менюсу 🍲</h1>

//       <form onSubmit={addFood} style={{ marginBottom: '30px', backgroundColor: '#fff', padding: '20px', borderRadius: '10px', display: 'inline-block', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
//         <h3>Жаңы тамак кошуу</h3>
//         <input 
//           type="text" 
//           placeholder="Тамактын аты" 
//           value={newName}
//           onChange={(e) => setNewName(e.target.value)}
//           style={{ padding: '8px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
//         />
//         <input 
//           type="number" 
//           placeholder="Баасы" 
//           value={newPrice}
//           onChange={(e) => setNewPrice(e.target.value)}
//           style={{ padding: '8px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc', width: '80px' }}
//         />
//         <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
//           Кошуу
//         </button>
//       </form>

//       <div>
//         {foods.length === 0 ? <p>Тизме бош, тамак кошуңуз!</p> : (
//           foods.map((food) => (
//             <FoodItem 
//               key={food.id} 
//               id={food.id} 
//               name={food.name} 
//               price={food.price} 
//               onDelete={deleteFood} // Функцияны ПРОПС катары берип жатабыз
//             />
//           ))
//         )}
//       </div>
//     </div>
//   );
// }






import { useState } from 'react';

function FoodItem({ id, name, price, onDelete }) {
  return (
    <div className="food-card">
      <div className="food-info">
        <span className="food-name">{name}</span>
        <span className="food-price">{price} сом</span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(id)}>Өчүрүү</button>
    </div>
  );
}

export default function App() {
  const [foods, setFoods] = useState([
    { id: 1, name: 'Плов', price: 250 },
    { id: 2, name: 'Лагман', price: 220 }
  ]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const addFood = (e) => {
    e.preventDefault();
    if (!newName || !newPrice) return;
    setFoods([...foods, { id: Date.now(), name: newName, price: newPrice }]);
    setNewName('');
    setNewPrice('');
  };

  const deleteFood = (id) => {
    setFoods(foods.filter(food => food.id !== id));
  };

  return (
    <div className="container">
      <h1 className="title">Кыргыз Ашканасы 🥘</h1>
      
      <form className="add-form" onSubmit={addFood}>
        <input 
          className="input-field"
          placeholder="Тамактын аты..." 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input 
          className="input-field small"
          type="number" 
          placeholder="Баасы" 
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
        <button className="add-btn" type="submit">Кошуу</button>
      </form>

      <div className="food-list">
        {foods.length === 0 ? <p className="empty-msg">Азырынча меню бош...</p> : (
          foods.map(food => (
            <FoodItem key={food.id} {...food} onDelete={deleteFood} />
          ))
        )}
      </div>

      {/* Бул жерге CSS стилдерин түздөн-түз коштук */}
      <style>{`
        .container { text-align: center; font-family: 'Segoe UI', sans-serif; background: #f4f7f6; min-height: 100vh; padding: 40px 20px; }
        .title { color: #2c3e50; margin-bottom: 30px; font-size: 2.5rem; }
        .add-form { background: white; padding: 25px; border-radius: 12px; display: inline-block; box-shadow: 0 10px 25px rgba(0,0,0,0.1); margin-bottom: 40px; }
        .input-field { padding: 12px; margin-right: 10px; border: 2px solid #eee; border-radius: 8px; outline: none; transition: 0.3s; }
        .input-field:focus { border-color: #3498db; }
        .input-field.small { width: 80px; }
        .add-btn { padding: 12px 25px; background: #2ecc71; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; transition: 0.3s; }
        .add-btn:hover { background: #27ae60; transform: translateY(-2px); }
        .food-list { display: flex; flex-direction: column; align-items: center; gap: 15px; }
        .food-card { background: white; width: 100%; max-width: 400px; padding: 15px 20px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: 0.3s; }
        .food-card:hover { transform: scale(1.02); box-shadow: 0 8px 15px rgba(0,0,0,0.1); }
        .food-name { font-size: 1.2rem; font-weight: 600; color: #34495e; }
        .food-price { color: #27ae60; font-weight: bold; margin-left: 10px; }
        .delete-btn { background: #e74c3c; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; opacity: 0.8; transition: 0.3s; }
        .delete-btn:hover { opacity: 1; background: #c0392b; }
        .empty-msg { color: #7f8c8d; font-style: italic; }
      `}</style>
    </div>
  );
}