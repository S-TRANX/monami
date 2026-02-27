import { useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";
type MenuItem = {
  id: string;
  name: string;
  price: number;
  description?: string;
};

type CartItem = MenuItem & {
  qty: number;
};

type Category = {
  id: string;
  name: string;
  emoji: string;
  items: MenuItem[];
};

const BASE_CATEGORIES: Category[] = [
  {
    id: "coffee",
    name: "Coffee",
    emoji: "☕",
    items: [
      { id: "espresso", name: "Espresso", price: 90, description: "Strong, rich 25–30 ml shot" },
      { id: "doppio", name: "Double Espresso", price: 140, description: "Strong, rich 55–60 ml shot" },
      { id: "americano_s", name: "Americano (S)", price: 120, description: "Milder than espresso; long and smooth" },
      { id: "americano_l", name: "Americano (L)", price: 160, description: "Milder than espresso; long and smooth" },
      { id: "cappuccino", name: "Cappuccino", price: 150, description: "Espresso, steamed milk, creamy foam" },
      { id: "latte", name: "Latte", price: 170, description: "Espresso, steamed milk, light foam" },
      { id: "honey_latte", name: "Honey Latte", price: 190, description: "Espresso, honey, microfoam milk, whipped cream" },
      { id: "flat_white", name: "Flat White", price: 150, description: "Espresso, silky texture, stronger coffee taste" },
      { id: "caramel_latte", name: "Caramel Latte", price: 190, description: "Espresso, caramel sauce, microfoam milk, whipped cream" },
      { id: "caramel_mac", name: "Caramel Macchiato", price: 190, description: "Espresso, caramel sauce, microfoam milk, caramel art" },
      { id: "latte_mac", name: "Latte Macchiato", price: 180, description: "Ristretto, microfoam milk; stronger coffee taste" },
      { id: "mocha", name: "Cafe Mocha", price: 240, description: "Double espresso, steamed milk, chocolate syrup, whipped cream" },
      { id: "esp_mac", name: "Espresso Macchiato", price: 120, description: "Espresso shot with milk foam on top" },
      { id: "piccolo", name: "Piccolo Latte", price: 170, description: "Ristretto, steamed milk, light foam" },
      { id: "con_panna", name: "Espresso Con Panna", price: 210, description: "Espresso with whipped cream" },
      { id: "affogato", name: "Espresso Affogato", price: 220, description: "Espresso served with ice cream" },
    ],
  },
  {
    id: "iced",
    name: "Iced",
    emoji: "🧊",
    items: [
      { id: "iced_americano_s", name: "Iced Americano (S)", price: 160, description: "Long and smooth with ice cubes" },
      { id: "iced_americano_l", name: "Iced Americano (L)", price: 200, description: "Long and smooth with ice cubes" },
      { id: "iced_latte_s", name: "Iced Latte / Cappuccino (S)", price: 190, description: "Espresso with ice cubes and chilled milk" },
      { id: "iced_latte_l", name: "Iced Latte / Cappuccino (L)", price: 230, description: "Espresso with ice cubes and chilled milk" },
      { id: "iced_mocha_s", name: "Iced Mocha (S)", price: 220, description: "Double espresso, chilled milk, chocolate, whipped cream" },
      { id: "iced_mocha_l", name: "Iced Mocha (L)", price: 260, description: "Double espresso, chilled milk, chocolate, whipped cream" },
      { id: "iced_caramel_mac", name: "Iced Caramel Macchiato", price: 230, description: "Espresso, caramel sauce, microfoam milk, caramel art" },
      { id: "iced_peach_tea", name: "Iced Peach Tea", price: 180, description: "Peach tea grains with ice cubes and chilled water" },
      { id: "iced_lemonade_s", name: "Iced Lemonade (S)", price: 130, description: "Lemon juice with ice cubes and chilled water" },
      { id: "iced_lemonade_l", name: "Iced Lemonade / Mint (L)", price: 160, description: "Lemon juice with ice cubes and chilled water" },
      { id: "iced_lemon_tea", name: "Iced Lemon Tea", price: 100, description: "Brewed tea with lemon juice and ice cubes" },
    ],
  },
  {
    id: "blended",
    name: "Blended",
    emoji: "🥤",
    items: [
      { id: "blended_mocha", name: "Blended Mocha", price: 290, description: "Double espresso, chilled milk, mocha and chocolate, whipped cream" },
      { id: "blended_vanilla_mocha", name: "Blended Vanilla Mocha", price: 350, description: "Double espresso, chilled milk, mocha, vanilla ice cream" },
      { id: "blended_caramel_mac", name: "Blended Caramel Macchiato", price: 280, description: "Espresso, caramel sauce, chilled milk, whipped cream" },
      { id: "blended_ice_cream", name: "Blended Ice Cream Shake", price: 260, description: "Flavoured ice cream blended with chilled milk" },
      { id: "blended_oreo", name: "Blended Oreo Cookie Shake", price: 350, description: "Chilled milk, Oreo biscuit, vanilla ice cream, whipped cream" },
      { id: "blended_smoothie", name: "Blended Smoothies", price: 350, description: "Yogurt, chilled milk, vanilla ice cream, fruit jam, whipped cream" },
      { id: "blended_ice_coffee", name: "Ice Coffee Blended", price: 270, description: "Double shot espresso, topped with whipped cream" },
    ],
  },
  {
    id: "alternatives",
    name: "Alternatives",
    emoji: "🍵",
    items: [
      { id: "black_tea", name: "Black Tea", price: 40 },
      { id: "milk_tea", name: "Milk Tea", price: 60 },
      { id: "honey_lemon", name: "Honey Hot Lemon", price: 70 },
      { id: "hot_choc", name: "Hot Chocolate", price: 140 },
      { id: "green_tea", name: "Green Tea", price: 90 },
      { id: "jasmine_tea", name: "Jasmine Tea", price: 90 },
      { id: "peach_tea", name: "Peach Tea", price: 110 },
      { id: "apple_tea", name: "Apple Tea", price: 110 },
    ],
  },
  {
    id: "bakes",
    name: "Bakes",
    emoji: "🥐",
    items: [
      { id: "plain_croissant", name: "Plain Croissant", price: 40 },
      { id: "choc_croissant", name: "Chocolate Croissant", price: 55 },
      { id: "cheese_croissant", name: "Cheese Croissant", price: 60 },
      { id: "milk_cookies", name: "Milk Cookies", price: 10 },
      { id: "cream_doughnut", name: "Cream Doughnut", price: 60 },
      { id: "doughnut", name: "Doughnut", price: 30 },
      { id: "vanilla_muffin", name: "Vanilla Muffin", price: 45 },
      { id: "choc_muffin", name: "Chocolate Cup Muffin", price: 65 },
      { id: "cupcake", name: "Cup Cake", price: 45 },
      { id: "macaron", name: "Coconut Macaron", price: 50 },
      { id: "brownie", name: "Brownie", price: 220 },
      { id: "fruit_cake", name: "Fruit Cake (Slice)", price: 20 },
    ],
  },
];

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category>(BASE_CATEGORIES[0]);
  const [discount, setDiscount] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [customName, setCustomName] = useState<string>("");
  const [customPrice, setCustomPrice] = useState<string>("");
  const [customError, setCustomError] = useState<string>("");
  const [error, setError] = useState("");

  const addItem = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing)
        return prev.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const increaseQty = (id: string) =>
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i));

  const decreaseQty = (id: string) =>
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter((i) => i.qty > 0)
    );

  const clearBill = () => {
    setCart([]);
    setDiscount("");
    setCustomerName("");
    setPhone("");
  };

  const addCustomItem = () => {
    const name = customName.trim();
    const price = parseFloat(customPrice);
    if (!name) { setCustomError("Please enter a name."); return; }
    if (isNaN(price) || price <= 0) { setCustomError("Please enter a valid price."); return; }
    setCustomError("");
    const id = `custom_${Date.now()}`;
    addItem({ id, name, price });
    setCustomName("");
    setCustomPrice("");
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountPct = Math.min(Math.max(parseFloat(discount) || 0, 0), 100);
  const discountAmt = Math.round(subtotal * discountPct / 100);
  const total = subtotal - discountAmt;
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

 const handlePrint = async () => {
  if (!customerName.trim()) {
    setError("Please enter a customer name.");
    return;
  }

  setError("");

  const bill = { customerName, phone, items: cart, subtotal, discountPct, discountAmt, total };

  try {
    const response = await (window as any).api?.saveBill(bill);

    if (response?.success) {
      window.print();
      clearBill();
    } else {
      setError("Failed to save bill.");
    }
  } catch (error) {
    console.error(error);
    setError("Error saving bill.");
  }
};

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
       <div className="header-brand">
  <img src={logo} alt="Mon Ami Logo" className="brand-logo" />
  <div className="brand-text">
    <h1>Mon Ami</h1>
    <div className="tagline">My Friend's Coffee</div>
  </div>
</div>
        <div className="header-location">📍 Kuleshwor, Kathmandu</div>
      </header>

      {/* Menu Panel */}
      <main className="menu-panel">
        <div className="section-label">Menu</div>

        <div className="categories">
          {BASE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`cat-btn${activeCategory.id === cat.id ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              <span>{cat.emoji}</span>
              {cat.name}
            </button>
          ))}
        </div>

        <div className="items-grid">
          {activeCategory.items.map((item) => (
            <div key={item.id} className="item-card" onClick={() => addItem(item)}>
              <div className="item-name">{item.name}</div>
              {item.description && <div className="item-desc">{item.description}</div>}
              <div className="item-price">Rs {item.price}</div>
              <div className="item-add-hint">tap to add</div>
            </div>
          ))}
        </div>

        {/* Custom Item Entry */}
        <div className="custom-section">
          <div className="section-label" style={{ marginBottom: "12px" }}>Custom Entry</div>
          <div className="custom-form">
            <input
              className="custom-input"
              type="text"
              placeholder="Item name"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustomItem()}
            />
            <input
              className="custom-input custom-input-price"
              type="number"
              placeholder="Price (Rs)"
              value={customPrice}
              min="0"
              onChange={(e) => setCustomPrice(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustomItem()}
            />
            <button className="custom-add-btn" onClick={addCustomItem}>+ Add</button>
          </div>
          {customError && <div className="custom-error">{customError}</div>}
        </div>
      </main>

      {/* Bill Panel */}
      <aside className="bill-panel">
        <div className="bill-header">
          <div className="bill-title">Current Order</div>
          {totalItems > 0 && <span className="bill-count">{totalItems} items</span>}
        </div>

        {/* Customer Info */}
        <div className="customer-section">
          <input
            className="customer-input"
            type="text"
            placeholder="Customer Name *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <input
            className="customer-input"
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {cart.length === 0 ? (
          <div className="bill-empty">
            <div className="bill-empty-icon">☕</div>
            <span>No items yet</span>
            <span>Select from the menu</span>
          </div>
        ) : (
          <div className="bill-items">
            {cart.map((item) => (
              <div key={item.id} className="bill-row">
                <div className="bill-row-info">
                  <div className="bill-row-name">{item.name}</div>
                  <div className="bill-row-unit">Rs {item.price} each</div>
                </div>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => decreaseQty(item.id)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => increaseQty(item.id)}>+</button>
                </div>
                <div className="bill-row-price">Rs {item.price * item.qty}</div>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <>
            <hr className="bill-divider" />

            <div className="discount-row">
              <label className="discount-label">Discount</label>
              <div className="discount-input-wrap">
                <input
                  className="discount-input"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
                <span className="discount-pct-sign">%</span>
              </div>
            </div>

            {discountAmt > 0 && (
              <div className="discount-saving-row">
                <span>Subtotal</span>
                <span>Rs {subtotal}</span>
              </div>
            )}
            {discountAmt > 0 && (
              <div className="discount-saving-row discount-saving-highlight">
                <span>Discount ({discountPct}%)</span>
                <span>− Rs {discountAmt}</span>
              </div>
            )}

            <div className="bill-total-row">
              <span className="bill-total-label">Total</span>
              <span className="bill-total-amount">
                <span className="bill-total-rs">Rs</span>{total}
              </span>
            </div>
          </>
        )}
        {error && <div className="bill-error">{error}</div>}

        <div className="bill-actions">
          <button className="btn-print" onClick={handlePrint} disabled={cart.length === 0}>
            🖨️ &nbsp;Print Bill
          </button>
          <button className="btn-clear" onClick={clearBill} disabled={cart.length === 0}>
            Clear Order
          </button>
        </div>
      </aside>
    </div>
  );
}