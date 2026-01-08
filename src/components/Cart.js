function Cart({ cart, removeFromCart, totalPrice }) {
  return (
    <div className="cart">
      <h2>Your Selected Activities</h2>
      <ul>
        {cart.length > 0
          ? cart.map((item, index) => (
              <li key={index} className={item.added ? "added" : ""}>
                {item.name} - {item.price === 0 ? "Free" : `€${item.price}`}
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </li>
            ))
          : null}
      </ul>
      <h3>Total: €{totalPrice}</h3>
    </div>
  );
}

export default Cart;
