import clsx from "clsx";
import { FaTrash } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../../redux/products/productsSlice";
import { addToCart } from "../../redux/cart/cartSlice";
import { toast } from "react-toastify";

export const ProductItem = ({ id, title, price, stock, brand }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ id, title, price, stock, brand }));
    toast.success("Added to cart!");
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <div className="d-flex flex-row align-items-center">
            <div className="ms-3">
              <h5>{title}</h5>
              <p className="small mb-0">{brand}</p>
            </div>
          </div>
          <div className="d-flex flex-row align-items-center">
            <div style={{ width: "80px" }}>
              <h5
                style={{ fontSize: 14 }}
                className={clsx("fw-normal mb-0 me-4", {
                  "text-success": stock > 5,
                  "text-warning": stock < 5 && stock > 0,
                  "text-danger": stock === 0,
                })}
              >
                {stock === 0
                  ? "Out of stock"
                  : stock < 5
                  ? "Few left"
                  : "In stock"}
              </h5>
            </div>
            <div style={{ width: "80px" }}>
              <h5 className="mb-0">${price}</h5>
            </div>
            <button
              onClick={handleAddToCart}
              type="button"
              className="btn btn-primary btn-lg me-4"
            >
              Add to cart
            </button>
            <button
              onClick={() => dispatch(deleteProduct(id))}
              type="button"
              style={{ backgroundColor: "transparent", border: "none" }}
            >
              <FaTrash color="red" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
