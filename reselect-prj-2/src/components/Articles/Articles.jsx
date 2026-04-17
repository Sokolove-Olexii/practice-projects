import { Button } from "../Button/Button";
import { ArticlesItem } from "./ArticlesItem";
import { ArticlesSearch } from "./ArticlesSearch";
import { ArticlesLoader } from "./ArticlesLoader";
import { ArticlesError } from "./ArticlesError/ArticlesError";
import { getArticles } from "../../services/articlesServices";
import { useState } from "react";
import { useCallback } from "react";
import { useFetch } from "../../hooks/useFetch";

const fetchStatus = {
  Idle: "idle",
  Loading: "loading",
  Success: "success",
  Error: "error",
};

const Articles = () => {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const fetchArticles = useCallback(
    () => getArticles(query, page),
    [page, query],
  );

  const { data, status } = useFetch(fetchArticles);

  const handleSearch = (query) => {
    setQuery(query);
    setPage(1);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  if (status === fetchStatus.Loading || status === fetchStatus.Idle) {
    return <ArticlesLoader />;
  }

  if (status === fetchStatus.Error) {
    return <ArticlesError />;
  }

  const { articles } = data;

  return (
    <>
      <ArticlesSearch onSubmitSearch={handleSearch} />
      <div className="container-fluid g-0">
        <div className="row">
          {articles?.map((article) => (
            <ArticlesItem key={article.url} article={article} />
          ))}
        </div>
      </div>

      <div className="pagination">
        <div className="btn-group my-4 mx-auto btn-group-lg">
          {true && <Button onClick={handleLoadMore}>Load more</Button>}
        </div>
      </div>
    </>
  );
};

export default Articles;
