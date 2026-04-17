import { useContext } from "react";
import Login from "./Login/Login";
import Nav from "./Nav/Nav";
import { AuthContext } from "../../../context/AuthContext";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItemsCount, selectCartTotal, toggleCart } from "../../../redux/cart/cartSlice";
import { FaShoppingCart } from "react-icons/fa";

export const Sidebar = () => {
  const { isLogin } = useContext(AuthContext);
  const cartItemsCount = useSelector(selectCartItemsCount);
  const cartTotal = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <aside
      className="nav nav-pills p-4 bg-light col-2 border-end"
      style={{ position: "sticky", top: 0, height: "100vh" }}
    >
      <div
        className="d-flex flex-column h-100 w-100"
      >
        {isLogin ? <Nav /> : <Login />}

        {isLogin && (
          <div className="mt-auto pt-4 border-top w-100">
            <button 
              className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-3 py-3 shadow-sm rounded-3"
              onClick={() => dispatch(toggleCart())}
            >
              <FaShoppingCart size={24} />
              <div className="text-start">
                <span className="d-block fw-bold" style={{ fontSize: '1.1rem' }}>
                  Cart ({cartItemsCount})
                </span>
                <small className="d-block opacity-75">${cartTotal.toFixed(2)}</small>
              </div>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
