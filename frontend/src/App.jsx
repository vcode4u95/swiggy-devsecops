
import { useEffect, useMemo, useState } from 'react'
import {
  Search, MapPin, ChevronDown, ShoppingCart, Star, Clock,
  ArrowLeft, Plus, Minus, X, Bike, Heart, Leaf, ArrowRight
} from 'lucide-react'
import './App.css'

// Backend API address
const API_URL = '/api'

// Maps database restaurant names to the existing sample menu IDs.
// The menu remains static until we build the Menu API.
const MENU_RESTAURANT_IDS = {
  'Biryani House': 1,
  'Pizza Paradise': 2,
  'Burger Junction': 3,
  'South Spice': 4,
  'Chinese Wok': 5,
  'Sweet Treats': 6,
  'Rolls & More': 7,
  'Punjabi Tadka': 8
}

// Existing sample menu data
const menuItems = [
  {
    id: 101,
    restaurantId: 1,
    category: 'Biryani',
    name: 'Hyderabadi Chicken Biryani',
    description: 'Aromatic basmati rice, tender chicken and traditional spices.',
    type: 'nonveg',
    rating: '4.5',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400',
    variants: [{ name: 'Half', price: 160 }, { name: 'Full', price: 290 }]
  },
  {
    id: 102,
    restaurantId: 1,
    category: 'Biryani',
    name: 'Veg Dum Biryani',
    description: 'Fragrant basmati rice with fresh vegetables and herbs.',
    type: 'veg',
    rating: '4.3',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400',
    variants: [{ name: 'Half', price: 120 }, { name: 'Full', price: 220 }]
  },
  {
    id: 103,
    restaurantId: 1,
    category: 'Starters',
    name: 'Chicken 65',
    description: 'Crispy chicken tossed with curry leaves and spices.',
    type: 'nonveg',
    rating: '4.4',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
    variants: [{ name: '6 Pcs', price: 150 }, { name: '12 Pcs', price: 270 }]
  },
  {
    id: 104,
    restaurantId: 1,
    category: 'Drinks',
    name: 'Fresh Lime Soda',
    description: 'Refreshing lime soda, served chilled.',
    type: 'veg',
    rating: '4.2',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=400',
    variants: [{ name: '250 ml', price: 50 }, { name: '300 ml', price: 65 }]
  },
  {
    id: 201,
    restaurantId: 2,
    category: 'Pizza',
    name: 'Farmhouse Pizza',
    description: 'Loaded with capsicum, onion, tomato and mozzarella.',
    type: 'veg',
    rating: '4.5',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    variants: [
      { name: 'Regular', price: 199 },
      { name: 'Medium', price: 349 },
      { name: 'Large', price: 499 }
    ]
  },
  {
    id: 202,
    restaurantId: 2,
    category: 'Pizza',
    name: 'Margherita Pizza',
    description: 'Classic mozzarella, tomato sauce and fresh basil.',
    type: 'veg',
    rating: '4.4',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=400',
    variants: [
      { name: 'Regular', price: 149 },
      { name: 'Medium', price: 279 },
      { name: 'Large', price: 399 }
    ]
  },
  {
    id: 203,
    restaurantId: 2,
    category: 'Sides',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and herbs.',
    type: 'veg',
    rating: '4.2',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400',
    variants: [{ name: '2 Pcs', price: 89 }, { name: '4 Pcs', price: 159 }]
  },
  {
    id: 301,
    restaurantId: 3,
    category: 'Burgers',
    name: 'Classic Cheese Burger',
    description: 'Juicy patty, cheese, lettuce and house sauce.',
    type: 'nonveg',
    rating: '4.4',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    variants: [{ name: 'Regular', price: 149 }, { name: 'Large', price: 219 }]
  },
  {
    id: 302,
    restaurantId: 3,
    category: 'Burgers',
    name: 'Veg Crunch Burger',
    description: 'Crispy vegetable patty with fresh vegetables.',
    type: 'veg',
    rating: '4.2',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400',
    variants: [{ name: 'Regular', price: 99 }, { name: 'Large', price: 159 }]
  },
  {
    id: 401,
    restaurantId: 4,
    category: 'South Indian',
    name: 'Masala Dosa',
    description: 'Golden crispy dosa with potato masala and chutney.',
    type: 'veg',
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    variants: [{ name: '1 Pc', price: 90 }, { name: '2 Pcs', price: 165 }]
  },
  {
    id: 402,
    restaurantId: 4,
    category: 'South Indian',
    name: 'Idli Sambar',
    description: 'Soft steamed idlis served with sambar.',
    type: 'veg',
    rating: '4.3',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    variants: [{ name: '2 Pcs', price: 50 }, { name: '4 Pcs', price: 90 }]
  },
  {
    id: 501,
    restaurantId: 5,
    category: 'Chinese',
    name: 'Veg Hakka Noodles',
    description: 'Stir-fried noodles with vegetables and sauces.',
    type: 'veg',
    rating: '4.2',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
    variants: [{ name: 'Half', price: 110 }, { name: 'Full', price: 190 }]
  }
]

const categories = [
  { name: 'All', emoji: '🍽️' },
  { name: 'Biryani', emoji: '🍛' },
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Burgers', emoji: '🍔' },
  { name: 'South Indian', emoji: '🥞' },
  { name: 'Chinese', emoji: '🥡' },
  { name: 'Desserts', emoji: '🍰' },
  { name: 'Rolls', emoji: '🌯' }
]

function App() {
  // Restaurants are now loaded from MongoDB through the backend API.
  const [restaurants, setRestaurants] = useState([])
  const [loadingRestaurants, setLoadingRestaurants] = useState(true)
  const [restaurantError, setRestaurantError] = useState('')

  const [restaurant, setRestaurant] = useState(null)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [vegOnly, setVegOnly] = useState(false)
  const [cart, setCart] = useState([])
  const [variantItem, setVariantItem] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)

  // Fetch restaurants from the Express API.
  useEffect(() => {
    const controller = new AbortController()

    async function fetchRestaurants() {
      try {
        setLoadingRestaurants(true)
        setRestaurantError('')

        const response = await fetch(`${API_URL}/restaurants`, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(`Server returned HTTP ${response.status}`)
        }

        const result = await response.json()

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error(result.message || 'Invalid restaurant API response')
        }

        // Convert MongoDB fields into the format used by the UI.
        const formattedRestaurants = result.data.map(item => ({
          id: item._id,
          menuKey: MENU_RESTAURANT_IDS[item.name] ?? null,
          name: item.name,
          cuisine: Array.isArray(item.cuisine)
            ? item.cuisine.join(', ')
            : item.cuisine || '',
          rating: item.rating ?? 0,
          time: item.deliveryTime || 'Delivery time unavailable',
          price: `₹${item.priceForTwo ?? 0} for two`,
          offer: item.offer || '',
          image: item.image || ''
        }))

        setRestaurants(formattedRestaurants)
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Restaurant API error:', error)
          setRestaurantError(
            'Unable to load restaurants. Please check that the backend server is running.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingRestaurants(false)
        }
      }
    }

    fetchRestaurants()

    return () => controller.abort()
  }, [])

  const filteredRestaurants = restaurants.filter(r =>
    `${r.name} ${r.cuisine}`.toLowerCase().includes(search.toLowerCase()) &&
    (
      activeCategory === 'All' ||
      r.cuisine.toLowerCase().includes(activeCategory.toLowerCase())
    )
  )

  const restaurantMenu = useMemo(() => menuItems.filter(item =>
    item.restaurantId === restaurant?.menuKey &&
    (!vegOnly || item.type === 'veg') &&
    `${item.name} ${item.description} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  ), [restaurant, vegOnly, search])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  function addItem(item, variant) {
    const key = `${item.id}-${variant.name}`

    setCart(current => {
      const existing = current.find(row => row.key === key)

      if (existing) {
        return current.map(row =>
          row.key === key ? { ...row, qty: row.qty + 1 } : row
        )
      }

      return [...current, {
        key,
        id: item.id,
        name: item.name,
        variant: variant.name,
        price: variant.price,
        qty: 1,
        restaurantId: item.restaurantId
      }]
    })

    setVariantItem(null)
  }

  function changeQty(key, amount) {
    setCart(current => current
      .map(item =>
        item.key === key ? { ...item, qty: item.qty + amount } : item
      )
      .filter(item => item.qty > 0)
    )
  }

  function getQty(itemId) {
    return cart
      .filter(item => item.id === itemId)
      .reduce((sum, item) => sum + item.qty, 0)
  }

  function openItem(item) {
    if (item.variants.length === 1) {
      addItem(item, item.variants[0])
    } else {
      setVariantItem(item)
    }
  }

  function decreaseItem(itemId) {
    const selected = cart.find(item => item.id === itemId)

    if (selected) {
      changeQty(selected.key, -1)
    }
  }

  function openRestaurant(item) {
    setRestaurant(item)
    setSearch('')
    setVegOnly(false)
  }

  function goHome() {
    setRestaurant(null)
    setSearch('')
    setVegOnly(false)
    setActiveCategory('All')
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={goHome}>
            food<span>ly.</span>
          </button>

          <div className="location-box">
            <MapPin size={19} />
            <div><strong>Mumbai</strong><small>India</small></div>
            <ChevronDown size={16} />
          </div>

          <div className="global-search">
            <Search size={19} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={
                restaurant
                  ? 'Search dishes in this restaurant'
                  : 'Search restaurants, cuisines and dishes'
              }
            />
          </div>

          <button className="cart-top" onClick={() => setCartOpen(true)}>
            <ShoppingCart size={19} /> Cart <b>{cartCount}</b>
          </button>
        </div>
      </header>

      {!restaurant ? (
        <main>
          <section className="welcome-banner">
            <div className="welcome-copy">
              <span className="kicker">YOUR CITY. YOUR FOOD.</span>
              <h1>Good food is always<br /><em>a good idea.</em></h1>
              <p>Discover restaurants and find your next favourite meal.</p>
              <div className="welcome-points">
                <span>⚡ Quick delivery</span>
                <span>✦ Great offers</span>
                <span>♥ Fresh choices</span>
              </div>
            </div>

            <div className="welcome-photo">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
                alt="Fresh food spread"
              />
              <div className="photo-note">
                <Bike size={19} />
                <span><b>Freshly prepared</b><small>Delivered to your door</small></span>
              </div>
            </div>
          </section>

          <section className="content-section">
            <div className="section-title">
              <div>
                <span className="kicker">EXPLORE BY CRAVING</span>
                <h2>What's on your mind?</h2>
              </div>
            </div>

            <div className="category-strip">
              {categories.map(c => (
                <button
                  key={c.name}
                  onClick={() => setActiveCategory(c.name)}
                  className={
                    activeCategory === c.name
                      ? 'food-category selected'
                      : 'food-category'
                  }
                >
                  <span>{c.emoji}</span><b>{c.name}</b>
                </button>
              ))}
            </div>
          </section>

          <section className="content-section restaurant-section">
            <div className="section-title">
              <div>
                <span className="kicker">HANDPICKED FOR YOU</span>
                <h2>Popular restaurants</h2>
              </div>
              {!loadingRestaurants && !restaurantError && (
                <span className="result-count">
                  {filteredRestaurants.length} places to explore
                </span>
              )}
            </div>

            {loadingRestaurants && (
              <div className="empty-state">Loading restaurants...</div>
            )}

            {restaurantError && (
              <div className="empty-state">
                <p>{restaurantError}</p>
                <button onClick={() => window.location.reload()}>
                  Try again
                </button>
              </div>
            )}

            {!loadingRestaurants && !restaurantError && (
              <>
                <div className="restaurant-grid">
                  {filteredRestaurants.map(r => (
                    <button
                      className="restaurant-card"
                      key={r.id}
                      onClick={() => openRestaurant(r)}
                    >
                      <div className="restaurant-cover">
                        <img src={r.image} alt={r.name} />
                        {r.offer && <span className="offer-tag">{r.offer}</span>}
                        <span className="heart"><Heart size={17} /></span>
                      </div>

                      <div className="restaurant-details">
                        <div className="restaurant-name-line">
                          <h3>{r.name}</h3>
                          <span className="rating-pill">
                            <Star size={12} fill="currentColor" /> {r.rating}
                          </span>
                        </div>
                        <p>{r.cuisine}</p>
                        <div className="restaurant-meta">
                          <span><Clock size={14} /> {r.time}</span>
                          <span>{r.price}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {filteredRestaurants.length === 0 && (
                  <div className="empty-state">
                    No restaurants found. Try another search.
                  </div>
                )}
              </>
            )}
          </section>
        </main>
      ) : (
        <main className="menu-page">
          <button className="back-link" onClick={goHome}>
            <ArrowLeft size={17} /> Back to restaurants
          </button>

          <section className="restaurant-heading">
            <div>
              <span className="kicker">RESTAURANT MENU</span>
              <h1>{restaurant.name}</h1>
              <p>{restaurant.cuisine}</p>
              <div className="restaurant-meta heading-meta">
                <span className="rating-pill">
                  <Star size={12} fill="currentColor" /> {restaurant.rating}
                </span>
                <span><Clock size={14} /> {restaurant.time}</span>
                <span>{restaurant.price}</span>
              </div>
            </div>
            <img src={restaurant.image} alt={restaurant.name} />
          </section>

          <div className="menu-toolbar">
            <div>
              <span className="kicker">FRESHLY PREPARED</span>
              <h2>Explore the menu</h2>
            </div>
            <button
              className={vegOnly ? 'veg-filter active' : 'veg-filter'}
              onClick={() => setVegOnly(!vegOnly)}
            >
              <Leaf size={16} /> Veg only <span className="toggle-dot" />
            </button>
          </div>

          <div className="menu-layout">
            <aside className="menu-categories">
              {[...new Set(restaurantMenu.map(item => item.category))].map(cat => (
                <a key={cat} href={`#${cat.replaceAll(' ', '-')}`}>
                  {cat}
                </a>
              ))}
            </aside>

            <section className="menu-list">
              {!restaurant.menuKey ? (
                <div className="empty-state">
                  Menu items for this restaurant have not been added yet.
                </div>
              ) : (
                <>
                  {[...new Set(restaurantMenu.map(item => item.category))].map(cat => (
                    <div
                      className="menu-group"
                      id={cat.replaceAll(' ', '-')}
                      key={cat}
                    >
                      <div className="menu-group-title">
                        <h3>{cat}</h3>
                        <span>
                          {restaurantMenu.filter(i => i.category === cat).length} items
                        </span>
                      </div>

                      {restaurantMenu
                        .filter(item => item.category === cat)
                        .map(item => (
                          <article className="dish-row" key={item.id}>
                            <div className="dish-copy">
                              <span className={item.type === 'veg' ? 'food-mark veg' : 'food-mark nonveg'}>
                                <i />
                              </span>
                              <h3>{item.name}</h3>
                              <div className="dish-price">
                                ₹{Math.min(...item.variants.map(v => v.price))}
                                {item.variants.length > 1 ? ' onwards' : ''}
                              </div>
                              <div className="dish-rating">
                                <Star size={12} fill="currentColor" /> {item.rating}
                              </div>
                              <p>{item.description}</p>
                            </div>

                            <div className="dish-photo">
                              <img src={item.image} alt={item.name} />
                              {getQty(item.id) === 0 ? (
                                <button
                                  className="add-dish"
                                  onClick={() => openItem(item)}
                                >
                                  ADD <Plus size={13} />
                                </button>
                              ) : (
                                <div className="quantity-control">
                                  <button onClick={() => decreaseItem(item.id)}>
                                    <Minus size={14} />
                                  </button>
                                  <b>{getQty(item.id)}</b>
                                  <button onClick={() => openItem(item)}>
                                    <Plus size={14} />
                                  </button>
                                </div>
                              )}
                            </div>
                          </article>
                        ))}
                    </div>
                  ))}

                  {restaurantMenu.length === 0 && (
                    <div className="empty-state">
                      No dishes found. Try a different search or filter.
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        </main>
      )}

      {cartCount > 0 && (
        <button className="cart-bar" onClick={() => setCartOpen(true)}>
          <span>
            <ShoppingCart size={19} /> {cartCount} ITEM{cartCount > 1 ? 'S' : ''} ADDED
          </span>
          <b>
            ₹{cartTotal.toFixed(0)}
            <span>View cart <ArrowRight size={16} /></span>
          </b>
        </button>
      )}

      {variantItem && (
        <div className="overlay" onClick={() => setVariantItem(null)}>
          <section className="variant-modal" onClick={e => e.stopPropagation()}>
            <button className="close-button" onClick={() => setVariantItem(null)}>
              <X />
            </button>
            <img src={variantItem.image} alt={variantItem.name} />
            <span className={variantItem.type === 'veg' ? 'food-mark veg' : 'food-mark nonveg'}>
              <i />
            </span>
            <h2>{variantItem.name}</h2>
            <p>{variantItem.description}</p>
            <h4>Choose your portion</h4>

            {variantItem.variants.map(v => (
              <div className="variant-option" key={v.name}>
                <div><b>{v.name}</b><span>₹{v.price}</span></div>
                <button onClick={() => addItem(variantItem, v)}>ADD</button>
              </div>
            ))}
          </section>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <section className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-heading">
              <div>
                <span className="kicker">YOUR SELECTION</span>
                <h2>Your cart</h2>
              </div>
              <button className="close-button" onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-state">
                Your cart is empty. Explore the menu to add something delicious.
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div className="cart-line" key={item.key}>
                    <div>
                      <b>{item.name}</b>
                      <small>{item.variant}</small>
                      <strong>₹{item.price * item.qty}</strong>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => changeQty(item.key, -1)}>
                        <Minus size={13} />
                      </button>
                      <b>{item.qty}</b>
                      <button onClick={() => changeQty(item.key, 1)}>
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <span>Subtotal</span>
                  <b>₹{cartTotal.toFixed(0)}</b>
                </div>
                <p className="cart-note">
                  This is a demo cart. Checkout and payment are not enabled.
                </p>
              </>
            )}
          </section>
        </div>
      )}

      <footer className="site-footer">
        <b>food<span>ly.</span></b>
        <p>Good food. Good mood. A learning project.</p>
      </footer>
    </div>
  )
}

export default App

