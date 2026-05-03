import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import Navbar from './Navbar';

const plants = [
  // Category 1: Air Purifying
  { category: 'Air Purifying', name: 'Snake Plant', price: 15, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&q=80&w=400' },
  { category: 'Air Purifying', name: 'Spider Plant', price: 12, image: 'https://images.unsplash.com/photo-1597055181300-e3633a287dd5?auto=format&fit=crop&q=80&w=400' },
  { category: 'Air Purifying', name: 'Peace Lily', price: 18, image: 'https://images.unsplash.com/photo-1593696954577-16d1a938c82b?auto=format&fit=crop&q=80&w=400' },
  { category: 'Air Purifying', name: 'Boston Fern', price: 14, image: 'https://images.unsplash.com/photo-1620127546416-0498eb7127e7?auto=format&fit=crop&q=80&w=400' },
  { category: 'Air Purifying', name: 'Rubber Plant', price: 20, image: 'https://images.unsplash.com/photo-1598531408104-5f560e29b1aa?auto=format&fit=crop&q=80&w=400' },
  { category: 'Air Purifying', name: 'Aloe Vera', price: 10, image: 'https://images.unsplash.com/photo-1596547609652-9cb5d8d737bf?auto=format&fit=crop&q=80&w=400' },

  // Category 2: Low Maintenance
  { category: 'Low Maintenance', name: 'ZZ Plant', price: 22, image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&q=80&w=400' },
  { category: 'Low Maintenance', name: 'Pothos', price: 11, image: 'https://images.unsplash.com/photo-1599598425947-330026293976?auto=format&fit=crop&q=80&w=400' },
  { category: 'Low Maintenance', name: 'Cast Iron Plant', price: 25, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400' },
  { category: 'Low Maintenance', name: 'Jade Plant', price: 16, image: 'https://images.unsplash.com/photo-1595152772591-1772cdab18f6?auto=format&fit=crop&q=80&w=400' },
  { category: 'Low Maintenance', name: 'Aglaonema', price: 19, image: 'https://images.unsplash.com/photo-1610630661608-f46332da1e7c?auto=format&fit=crop&q=80&w=400' },
  { category: 'Low Maintenance', name: 'Ponytail Palm', price: 24, image: 'https://images.unsplash.com/photo-1616690710400-a16d146927c5?auto=format&fit=crop&q=80&w=400' },

  // Category 3: Tropical
  { category: 'Tropical', name: 'Monstera', price: 30, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400' }, // placeholder
  { category: 'Tropical', name: 'Bird of Paradise', price: 35, image: 'https://images.unsplash.com/photo-1616690710400-a16d146927c5?auto=format&fit=crop&q=80&w=400' },
  { category: 'Tropical', name: 'Philodendron', price: 18, image: 'https://images.unsplash.com/photo-1593696954577-16d1a938c82b?auto=format&fit=crop&q=80&w=400' },
  { category: 'Tropical', name: 'Fiddle Leaf Fig', price: 40, image: 'https://images.unsplash.com/photo-1598531408104-5f560e29b1aa?auto=format&fit=crop&q=80&w=400' },
  { category: 'Tropical', name: 'Calathea', price: 28, image: 'https://images.unsplash.com/photo-1597055181300-e3633a287dd5?auto=format&fit=crop&q=80&w=400' },
  { category: 'Tropical', name: 'Majesty Palm', price: 32, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&q=80&w=400' }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.price }));
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <>
      <Navbar />
      <div className="product-list-container">
        {categories.map(category => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-grid">
              {plants.filter(p => p.category === category).map(plant => (
                <div key={plant.name} className="plant-card">
                  <img src={plant.image} alt={plant.name} className="plant-image" />
                  <div className="plant-info">
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-price">${plant.price}</p>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAddedToCart(plant.name)}
                    >
                      {isAddedToCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductList;
