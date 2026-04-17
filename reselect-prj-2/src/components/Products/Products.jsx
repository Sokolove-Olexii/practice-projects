import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../../redux/products/productsSlice";
import { toggleCart, selectIsCartOpen } from "../../redux/cart/cartSlice";
import { InStockFilter } from "./InStockFilter";
import { SearchInput } from "./SearchInput";
import { CategoryFilter } from "./CategoryFilter";
import productsJson from "../../data/products.json";
import { ProductsList } from "./ProductsList";
import { FiPlus, FiShoppingCart } from "react-icons/fi";

export const Products = () => {
  const dispatch = useDispatch();
  const isCartOpen = useSelector(selectIsCartOpen);

  const handleAddProduct = () => {
    const randomIndex = Math.floor(Math.random() * productsJson.length);
    dispatch(addProduct(productsJson[randomIndex]));
  };

  return (
    <>
      <div className="d-flex align-items-center mb-5">
        <InStockFilter />
        <CategoryFilter />
        <button
          type="button"
          className="btn btn-primary btn-lg ms-auto me-3"
          onClick={handleAddProduct}
        >
          <FiPlus />
        </button>
        <button
          type="button"
          className="btn btn-success btn-lg"
          onClick={() => dispatch(toggleCart())}
        >
          <FiShoppingCart className="me-2" />
          Cart
        </button>
      </div>

      <SearchInput />
      <ProductsList />
    </>
  );
};
