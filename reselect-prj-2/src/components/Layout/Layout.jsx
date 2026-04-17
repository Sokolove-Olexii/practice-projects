import { PropTypes } from "prop-types";
import { ToastContainer } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { selectIsCartOpen, toggleCart } from "../../redux/cart/cartSlice";
import Modal from "../Modal/Modal";
import Cart from "../Cart/Cart";

import { Sidebar } from "./Sidebar/Sidebar";
import { AuthProvider } from "../../context/AuthContext";
import { Outlet } from "react-router-dom";
import { Suspense } from "react";

export const Layout = () => {
  const isCartOpen = useSelector(selectIsCartOpen);
  const dispatch = useDispatch();

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <AuthProvider>
        <Sidebar />

        <main
          className="tab-content p-5 h-100 col-10"
          style={{ minHeight: "100vh" }}
        >
          <div className="tab-pane fade show active">
            <Suspense fallback={<p>Loading...</p>}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </AuthProvider>
      <ToastContainer />

      {isCartOpen && (
        <Modal onModalClose={() => dispatch(toggleCart())}>
          <Cart />
        </Modal>
      )}
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node,
};
