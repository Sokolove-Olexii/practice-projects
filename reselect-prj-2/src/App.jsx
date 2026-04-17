import { Layout } from "./components/Layout";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy } from "react";

import LoginPage from "./pages/LoginPage/LoginPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import SingleArticlePage from "./pages/SingleArticlePage/SingleArticlePage";
import CommentsPage from "./pages/SingleArticlePage/CommentsPage/CommentsPage";
import NewArticlePage from "./pages/NewArticlePage/NewArticlePage";
const HomePage = lazy(() => import("./pages/HomePage/HomePage"));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage/ArticlesPage"));
const ExercisesPage = lazy(() => import("./pages/ExercisesPage/ExercisesPage"));
const ProductsPage = lazy(
  () => import("./pages/ExercisesPage/ProductsPage/ProductsPage"),
);
const CounterPage = lazy(
  () => import("./pages/ExercisesPage/CounterPage/CounterPage"),
);

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />

          <Route path="articles" element={<ArticlesPage />} />
          <Route path="new-article" element={<NewArticlePage />} />
          <Route path="articles/:articleId" element={<SingleArticlePage />}>
            <Route path="comments" element={<CommentsPage />} />
          </Route>

          <Route path="login" element={<LoginPage />} />

          <Route path="exercises" element={<ExercisesPage />}>
            <Route index element={<Navigate to="products" />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="counter" element={<CounterPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
