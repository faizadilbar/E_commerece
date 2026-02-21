import React, { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [userToken, setUserToken] = useState(localStorage.getItem("token") || null);

  const email = localStorage.getItem("userEmail");

  const [taskTitle, setTaskTitle] = useState("");
const [taskDescription, setTaskDescription] = useState("");
const [taskPrice, setTaskPrice] = useState("");
const [taskImage, setTaskImage] = useState(null);
const [tasks, setTasks] = useState([]);
const [editingId, setEditingId] = useState(null);
const [showAll, setShowAll] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [sortOrder, setSortOrder] = useState("");
const [categoryFilter, setCategoryFilter] = useState(""); // << Add this line
const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
const [showCart, setShowCart] = useState(false);

  const SHIPPING = 150;

  useEffect(() => {
    fetchMyTasks();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const fetchMyTasks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/tasks/${email}`);
      setTasks(res.data);
      setShowAll(false);
      setShowCart(false);
      setSearchTerm("");
      setSortOrder("");
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAllTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
      setShowAll(true);
      setShowCart(false);
    } catch (err) {
      console.log(err);
    }
  };

  const addTask = async () => {
    if (!taskTitle || !taskPrice) return;

    const formData = new FormData();
    formData.append("email", email);
    formData.append("title", taskTitle);
    formData.append("description", taskDescription);
    formData.append("price", taskPrice);
    formData.append("image", taskImage);

    try {
      await axios.post(
        "http://localhost:5000/api/tasks/add",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setTaskTitle("");
      setTaskDescription("");
      setTaskPrice("");
      setTaskImage(null);
      fetchMyTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchMyTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const addToCart = (product) => {
    const alreadyInCart = cart.find(item => item._id === product._id);
    if (alreadyInCart) {
      alert("Product already in cart");
      return;
    }

    const cartProduct = {
      ...product,
      quantity: 1,
      size: "Medium",
      payment: false
    };
    
    const updatedCart = [...cart, cartProduct];
    setCart(updatedCart);
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    setCart(updatedCart);
  };

  const updateQty = (id, type) => {
    const updated = cart.map((item) => {
      if (item._id === id) {
        let qty = item.quantity;
        if (type === "inc") qty++;
        if (type === "dec" && qty > 1) qty--;
        return { ...item, quantity: qty };
      }
      return item;
    });
    setCart(updated);
  };

  const updateSize = (id, value) => {
    setCart(
      cart.map((item) =>
        item._id === id ? { ...item, size: value } : item
      )
    );
  };

  const toggleCOD = (id) => {
    setCart(
      cart.map((item) =>
        item._id === id ? { ...item, payment: !item.payment } : item
      )
    );
  };

  const updateTask = async (id) => {
    const formData = new FormData();
    formData.append("title", taskTitle);
    formData.append("description", taskDescription);
    formData.append("price", taskPrice);
    if (taskImage) formData.append("image", taskImage);

    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setEditingId(null);
      setTaskTitle("");
      setTaskDescription("");
      setTaskPrice("");
      setTaskImage(null);
      fetchMyTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const total = subtotal + (cart.length ? SHIPPING : 0);

  let displayedTasks = [...tasks];

  if (showAll) {
    if (searchTerm) {
      displayedTasks = displayedTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortOrder === "low") {
      displayedTasks.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high") {
      displayedTasks.sort((a, b) => b.price - a.price);
    }
  }

  return (
    <div style={styles.layout}>
      <div style={styles.sidebar}>
        <div style={styles.iconCircle}>👤</div>
        <p style={styles.emailText}>{email}</p>
        <div style={styles.authButtons}>
  {!userToken && (
    <>
      <button
        style={styles.loginBtn}
        onClick={() => window.location.href = "/login"}
      >
        Login
      </button>
      <button
        style={styles.signupBtn}
        onClick={() => window.location.href = "/register"}
      >
        Signup
      </button>
    </>
  )}
</div>


        <button style={styles.sidebarBtn} onClick={fetchMyTasks}>
          My Product
        </button>

        <button style={styles.sidebarBtn} onClick={fetchAllTasks}>
          Show All Product
        </button>
        <button
          style={styles.cartSidebarBtn}
          onClick={() => {
            setShowCart(true);
            setShowAll(false);
          }}
        >
          🛒 Cart ({cart.length})
        </button>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.container}>
          <h2 style={styles.header}>
            {showCart ? "Your Cart" : (showAll ? "All Products" : "My Shopping Screen")}
          </h2>

          {/* Cart View */}
          {showCart && (
           <div>
  {cart.map((item) => (
    <div key={item._id} style={styles.cartCard}>
      {/* Product Image */}
      {item.image && (
        <img
          src={`http://localhost:5000/images/${item.image}`}
          alt={item.title}
          style={styles.cartImage}
        />
      )}

      <h3 style={styles.taskTitle}>{item.title}</h3>
      <p style={styles.taskDesc}>Price: Rs {item.price}</p>

      <div style={styles.qtyBox}>
        <button style={styles.qtyButton} onClick={() => updateQty(item._id, "dec")}>-</button>
        <span style={{ color: "#00ffff", fontSize: "16px" }}>{item.quantity}</span>
        <button style={styles.qtyButton} onClick={() => updateQty(item._id, "inc")}>+</button>
      </div>

      <p style={styles.priceText}>Total: Rs {item.price * item.quantity}</p>

      <select
        style={styles.sizeSelect}
        value={item.size}
        onChange={(e) => updateSize(item._id, e.target.value)}
      >
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
        <option>XL</option>
      </select>

      <label style={styles.label}>
        <input
          type="checkbox"
          style={styles.checkbox}
          checked={item.payment}
          onChange={() => toggleCOD(item._id)}
        />
        <span style={{ color: "#ccc" }}>Cash On Delivery</span>
      </label>

      <button style={styles.deleteBtn} onClick={() => removeFromCart(item._id)}>
        Remove
      </button>
    </div>
  ))}

  {cart.length > 0 && (
    <div style={styles.summary}>
      <h3 style={styles.taskTitle}>Subtotal: Rs {subtotal}</h3>
      <h3 style={styles.taskTitle}>Shipping: Rs {SHIPPING}</h3>
      <h2 style={styles.header}>Total: Rs {total}</h2>

      {/* Confirm Order Button */}
      <button style={styles.confirmBtn} onClick={() => alert("Order Confirmed!")}>
        Confirm Order
      </button>
    </div>
  )}

  {cart.length === 0 && (
    <p style={{ color: "#00ffff", textAlign: "center" }}>Your cart is empty</p>
  )}
</div>

          )}

          {/* Add Product Form - Only show when not in cart view and not in all products view */}
          {!showAll && !showCart && (
            <div style={styles.inputGroup}>
              <input type="file"
                onChange={(e) => setTaskImage(e.target.files[0])}
                style={styles.input}
              />

              <input type="text"
                placeholder="Enter product name"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                style={styles.input}
              />

              <input type="text"
                placeholder="Enter description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                style={styles.input}
              />

              <input type="number"
                placeholder="Enter price"
                value={taskPrice}
                onChange={(e) => setTaskPrice(e.target.value)}
                style={styles.input}
              />

              {editingId ? (
                <button style={styles.updateBtn}
                  onClick={() => updateTask(editingId)}>
                  Update
                </button>
              ) : (
                <button style={styles.addBtn}
                  onClick={addTask}>
                  Add Product
                </button>
              )}
            </div>
          )}

          {/* Search and Sort - Only show in all products view */}
          {showAll && !showCart && (
  <div style={styles.searchSortWrapper}>
    {/* Search by product name */}
    <input
      type="text"
      placeholder="Search by product name"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={styles.searchInput}
    />
              <select
      value={sortOrder}
      onChange={(e) => setSortOrder(e.target.value)}
      style={styles.sortSelect}
    >
      <option value="">Sort by Price</option>
      <option value="low">Low to High</option>
      <option value="high">High to Low</option>
    </select>

    {/* Filter by category */}
    <select
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
      style={styles.sortSelect}
    >
      <option value="">All Categories</option>
      <option value="Cloth">Cloth</option>
      <option value="Shoes">Shoes</option>
      <option value="Bag">Bag</option>
      <option value="Toys">Toys</option>
      <option value="Rubber Band">Rubber Band</option>
    </select>
            </div>
          )}

          {/* Products Display - Don't show in cart view */}
          {!showCart && (
            <>
              {displayedTasks.length === 0 ? (
                <p style={{ color: "#00ffff" }}>No Product found</p>
              ) : (
                <div style={styles.productsGrid}>
                  {displayedTasks.map(task => (
                    <div key={task._id} style={styles.taskCard}>
                      {task.image && (
                        <img
                          src={`http://localhost:5000/images/${task.image}`}
                          alt="product"
                          style={styles.productImage}
                        />
                      )}

                      <h3 style={styles.taskTitle}>{task.title}</h3>
                      <p style={styles.taskDesc}>{task.description}</p>
                      <p style={styles.priceText}>Price: Rs {task.price}</p>
                        <div style={styles.starsWrapper}>
                <span style={styles.star}>★</span>
                <span style={styles.star}>★</span>
                <span style={styles.star}>★</span>
                <span style={styles.star}>★</span>
                <span style={styles.emptyStar}>☆</span>
              </div>
                      
                      {/* Show Add to Cart button only in all products view */}
                      {showAll && (
                        <button
                          style={styles.cartBtn}
                          onClick={() => addToCart(task)}
                        >
                          Add to Cart
                        </button>
                      )}

                      {/* Show Edit/Delete buttons only in my products view */}
                      {!showAll && (
                        <div>
                          <button style={styles.editBtn}
                            onClick={() => {
                              setEditingId(task._id);
                              setTaskTitle(task.title);
                              setTaskDescription(task.description);
                              setTaskPrice(task.price);
                            }}>
                            Edit
                          </button>

                          <button style={styles.deleteBtn}
                            onClick={() => deleteTask(task._id)}>
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: { display: "flex", minHeight: "100vh" },

  sidebar: {
    width: "220px",
    backgroundColor: "#111122",
    padding: "30px 15px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 0 20px #00ffff"
  },

  iconCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    backgroundColor: "#00ffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "35px",
    color: "#000",
    marginBottom: "20px"
  },

  emailText: { color: "#00ffff", fontSize: "14px" },

  sidebarBtn: {
    marginTop: "15px",
    padding: "10px",
    width: "100%",
    backgroundColor: "#00ffff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  authButtons: {
  display: "flex",
  justifyContent: "center",
  gap: "15px",
  marginBottom: "20px"
},

loginBtn: {
  padding: "10px 20px",
  backgroundColor: "#00ffff",
  color: "#000",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer"
},

signupBtn: {
  padding: "10px 20px",
  backgroundColor: "#ff00ff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer"
},


  mainContent: { flex: 1 },

  container: {
    padding: "40px",
    backgroundColor: "#0f0f1a",
    minHeight: "100vh",
    color: "#fff"
  },

  header: {
    textAlign: "center",
    color: "#00ffff"
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    maxWidth: "400px",
    margin: "20px auto"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #00ffff",
    backgroundColor: "#1a1a2e",
    color: "#00ffff"
  },

  addBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#00ffff",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer"
  },

  updateBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ff00ff",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer"
  },

  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "20px"
  },

  taskCard: {
    backgroundColor: "#1a1a2e",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 0 15px #00ffff"
  },

  taskTitle: { color: "#00ffff" },
  taskDesc: { color: "#ccc" },

  priceText: {
    color: "#00ff99",
    fontWeight: "bold"
  },

  productImage: {
  width: "100%",        // fill the card width
  height: "auto",       // automatically adjust height
  borderRadius: "8px",
  marginBottom: "10px",
  objectFit: "contain", // show the full image without cropping
  backgroundColor: "#000" // optional: black background if image is smaller
},




  editBtn: {
    marginRight: "10px",
    padding: "6px 12px",
    backgroundColor: "#ff00ff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#fff"
  },

  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#ff004c",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#fff",
    marginTop: "10px"
  },

  searchSortWrapper: {
  display: "flex",
  gap: "15px",
  marginBottom: "20px",
  flexWrap: "wrap"
},

searchInput: {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #00ffff",
  backgroundColor: "#1a1a2e",
  color: "#00ffff",
  outline: "none",
  flex: "1"
},

sortSelect: {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #00ffff",
  backgroundColor: "#1a1a2e",
  color: "#00ffff"
},

productsGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px"
},

starsWrapper: {
  margin: "5px 0",
  fontSize: "18px",
  color: "#ffcc00"
},

star: {
  color: "#ffcc00"
},

emptyStar: {
  color: "#555"
},

cartBtn: {
  padding: "10px 15px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#00ff00",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px",
  color: "#000"
},

  cartCard: {
  backgroundColor: "#1a1a2e",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "10px",
  boxShadow: "0 0 15px #00ffff",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
},

productImage: {
  width: "100%",        // fill the card width
  height: "auto",       // automatically adjust height
  borderRadius: "8px",
  marginBottom: "10px",
  objectFit: "contain", // show the full image without cropping
  backgroundColor: "#000" // optional: black background if image is smaller
},

cartImage: {
  width: "100%",        // fill container width
  maxHeight: "200px",   // limit max height
  objectFit: "contain", // preserve full image
  borderRadius: "8px",
  marginBottom: "10px",
  backgroundColor: "#000"
},


qtyBox: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  margin: "10px 0"
},

qtyButton: {
  padding: "5px 12px",
  borderRadius: "5px",
  border: "none",
  backgroundColor: "#00ffff",
  color: "#000",
  cursor: "pointer",
  fontWeight: "bold"
},

sizeSelect: {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #00ffff",
  backgroundColor: "#111122",
  color: "#00ffff",
  marginBottom: "10px"
},

label: {
  display: "flex",
  alignItems: "center",
  gap: "5px",
  marginBottom: "10px"
},

checkbox: {
  width: "16px",
  height: "16px"
},

confirmBtn: {
  marginTop: "15px",
  padding: "12px 20px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#00ff00",
  color: "#000",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 0 15px #00ff00"
},

 
  cartSidebarBtn: {
    marginTop: "15px",
    padding: "10px",
    width: "100%",
    backgroundColor: "#00ff99",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 0 10px #00ff99"
  },
  
  sizeSelect: {
    marginTop: "10px",
    padding: "6px",
    borderRadius: "6px",
    backgroundColor: "#111",
    color: "#00ffff",
    border: "1px solid #00ffff",
    width: "100%"
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px"
  },

  qtyButton: {
    padding: "5px 10px",
    backgroundColor: "#00ffff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  label: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    marginTop: "10px",
    cursor: "pointer"
  },

  checkbox: {
    cursor: "pointer",
    width: "16px",
    height: "16px"
  },

  cartCard: {
    backgroundColor: "#1a1a2e",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 0 15px #00ffff"
  },

  summary: {
    backgroundColor: "#1a1a2e",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0 0 15px #00ffff",
    textAlign: "center"
  }
};

export default Dashboard;