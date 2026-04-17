import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  incrementQuantity,
  decrementQuantity,
  updateQuantity,
  removeFromCart,
  clearCart,
  toggleCart,
} from "../../redux/cart/cartSlice";
import { toast } from "react-toastify";

const Cart = () => {
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  const handleBuy = () => {
    if (cartItems.length > 0) {
      toast.success("Purchase successful!");
      dispatch(clearCart());
      dispatch(toggleCart());
    } else {
      toast.error("Cart is empty");
    }
  };

  return (
    <section className="h-100 p-4 h-custom" style={{ backgroundColor: "#eee" }}>
      <h3 className="mb-4 pt-2 text-center fw-bold text-uppercase">
        Shopping cart
      </h3>

      {cartItems.length === 0 ? (
        <h5 className="text-center text-muted my-5">Your cart is empty</h5>
      ) : (
        <div style={{ maxHeight: "60vh", overflowY: "auto" }} className="mb-4">
          {cartItems.map((item) => (
            <div key={item.id} className="d-flex align-items-center mb-4 shadow-sm p-3 rounded bg-white">
              <div className="ms-3 flex-grow-1">
                <h5 className="text-primary mb-1">{item.title}</h5>
                <h6 style={{ color: "#9e9e9e" }} className="mb-0">{item.brand}</h6>
                <p className="fw-bold mb-0 text-success">${item.price}</p>
              </div>

              <div className="d-flex align-items-center gap-3">
                <button
                  onClick={() => dispatch(decrementQuantity(item.id))}
                  className="btn btn-outline-primary btn-sm p-2"
                >
                  <FaMinus />
                </button>

                <div style={{ width: 60 }}>
                  <input
                    onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
                    style={{ fontSize: 16 }}
                    min="1"
                    value={item.quantity.toString()}
                    type="number"
                    className="form-control text-center px-1"
                  />
                </div>

                <button
                  onClick={() => dispatch(incrementQuantity(item.id))}
                  className="btn btn-outline-primary btn-sm p-2"
                >
                  <FaPlus />
                </button>
                
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="btn btn-outline-danger btn-sm p-2 ms-2"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className="d-flex justify-content-between p-3 mb-4 rounded"
        style={{ backgroundColor: "#e1f5fe" }}
      >
        <h5 className="fw-bold mb-0">Total:</h5>
        <h5 className="fw-bold mb-0 text-success">${total.toFixed(2)}</h5>
      </div>

      <div className="w-100 d-flex justify-content-center">
        <button
          onClick={handleBuy}
          type="button"
          disabled={cartItems.length === 0}
          className="btn btn-primary btn-block btn-lg px-5"
        >
          Buy now
        </button>
      </div>
    </section>
  );
};

export default Cart;
