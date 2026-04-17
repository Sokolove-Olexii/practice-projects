import { createSelector } from "@reduxjs/toolkit";

export const selectIsModalOpen = (state) => state.products.isModalOpen;

export const selectProducts = (state) => state.products.items;

export const selectProductsSearch = (state) => state.products.search;

export const selectProductsIsInStock = (state) => state.products.isInStock;

export const selectProductsCategory = (state) => state.products.category;

export const selectFilteredProducts = createSelector(
  [selectProducts, selectProductsSearch, selectProductsIsInStock, selectProductsCategory],
  (products, search, isInStock, category) => {
    let filteredProducts = products.filter(({ title }) =>
      title.toLowerCase().includes(search.toLowerCase().trim())
    );

    if (isInStock) {
      filteredProducts = filteredProducts.filter(({ stock }) => stock > 0);
    }

    if (category && category !== "all" && category !== "") {
      filteredProducts = filteredProducts.filter((product) => product.category === category);
    }

    return filteredProducts;
  }
);

export const selectTotalWithDiscount = createSelector(
  selectFilteredProducts,
  (filteredProducts) => {
    return filteredProducts.reduce(
      (acc, { discountPercentage }) => (discountPercentage > 0 ? acc + 1 : acc),
      0
    );
  }
);
