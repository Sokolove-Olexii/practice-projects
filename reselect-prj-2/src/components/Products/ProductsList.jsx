import { useSelector } from "react-redux";
import { NotFoundProducts } from "./NotFoundProducts";
import { ProductItem } from "./ProductItem";
import {
  selectFilteredProducts,
  selectTotalWithDiscount,
} from "../../redux/products/productsSelectors";

export const ProductsList = () => {
  const filteredProducts = useSelector(selectFilteredProducts);

  const totalWithDiscount = useSelector(selectTotalWithDiscount);

  if (!filteredProducts.length) {
    return <NotFoundProducts />;
  }

  return (
    <section className="h-100 h-custom">
      <div className="d-flex justify-content-end mb-3">
        <span className="badge bg-info text-dark fs-6 py-2 px-3">
          Special offer total: {totalWithDiscount}
        </span>
      </div>
      {filteredProducts.map((product) => (
        <ProductItem key={product.id} {...product} />
      ))}
    </section>
  );
};
