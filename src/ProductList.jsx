import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plantsData = [
  {
    category: 'Air Purifying',
    plants: [
      { name: 'Snake Plant', price: 25, description: 'Excellent air purifier, requires minimal water.', image: 'https://images.unsplash.com/photo-1593482892290-f54927eba78f?w=400&q=80' },
      { name: 'Spider Plant', price: 15, description: 'Easy to grow, produces offshoots and cleans air.', image: 'https://images.unsplash.com/photo-1615560965384-e4ba6f53e66a?w=400&q=80' },
      { name: 'Peace Lily', price: 30, description: 'Beautiful white flowers, removes toxins effectively.', image: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?w=400&q=80' },
      { name: 'Boston Fern', price: 20, description: 'Lush fronds, great for humid environments.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80' },
      { name: 'Rubber Plant', price: 35, description: 'Striking dark leaves, sturdy and air-cleaning.', image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&q=80' },
      { name: 'Aloe Vera', price: 18, description: 'Medicinal properties, loves bright indirect light.', image: 'https://images.unsplash.com/photo-1596547609652-9cb5d8d737b9?w=400&q=80' },
    ]
  },
  {
    category: 'Pet Friendly',
    plants: [
      { name: 'Calathea', price: 28, description: 'Stunning leaf patterns, safe for cats and dogs.', image: 'https://images.unsplash.com/photo-1620127807584-913a07cecbba?w=400&q=80' },
      { name: 'Parlor Palm', price: 22, description: 'Elegant and feathery, non-toxic to pets.', image: 'https://images.unsplash.com/photo-1597204908906-8b27f2f11181?w=400&q=80' },
      { name: 'Peperomia', price: 16, description: 'Compact and cute, perfectly pet-safe.', image: 'https://images.unsplash.com/photo-1620127599818-df86a7610ce5?w=400&q=80' },
      { name: 'Money Tree', price: 40, description: 'Braided trunk, brings good luck and is pet-friendly.', image: 'https://images.unsplash.com/photo-1610484742490-349f257a07fc?w=400&q=80' },
      { name: 'Cast Iron Plant', price: 32, description: 'Indestructible and totally safe for furry friends.', image: 'https://images.unsplash.com/photo-1601614486661-8938164b1ea9?w=400&q=80' },
      { name: 'Ponytail Palm', price: 26, description: 'Fun quirky shape, loves sun, pet safe.', image: 'https://images.unsplash.com/photo-1601985705806-5b9a71f6004f?w=400&q=80' },
    ]
  },
  {
    category: 'Low Maintenance',
    plants: [
      { name: 'ZZ Plant', price: 24, description: 'Thrives on neglect, beautiful glossy leaves.', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400&q=80' },
      { name: 'Pothos', price: 14, description: 'Fast trailing vine, almost impossible to kill.', image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400&q=80' },
      { name: 'Jade Plant', price: 20, description: 'Classic succulent, needs very little watering.', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&q=80' },
      { name: 'Philodendron', price: 18, description: 'Heart-shaped leaves, very adaptable to low light.', image: 'https://images.unsplash.com/photo-1613017260533-3d0d82998782?w=400&q=80' },
      { name: 'Cactus', price: 12, description: 'Sun loving, water once a month.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80' },
      { name: 'Succulent Mix', price: 15, description: 'A cute variety of easy-care desert beauties.', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&q=80' },
    ]
  }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addItem({
      name: plant.name,
      image: plant.image,
      cost: plant.price
    }));
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  return (
    <div className="product-list-container">
      {plantsData.map((categoryGroup, index) => (
        <div key={index} className="category-section">
          <h2 className="category-title">{categoryGroup.category}</h2>
          <div className="product-grid">
            {categoryGroup.plants.map((plant, pIndex) => (
              <div key={pIndex} className="product-card">
                <img src={plant.image} alt={plant.name} className="product-image" />
                <div className="product-info">
                  <h3 className="product-name">{plant.name}</h3>
                  <p className="product-price">${plant.price}</p>
                  <p className="product-description">{plant.description}</p>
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
  );
};

export default ProductList;
