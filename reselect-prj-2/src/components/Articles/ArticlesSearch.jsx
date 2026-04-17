import Button from "../Button/Button";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export const ArticlesSearch = () => {
  const [search, setSearch] = useState("");
  const [, setSearchParams] = useSearchParams();

  const handleChangeSearch = (event) => {
    setSearch(event.target.value);
  };

  const handleSubmitSearch = () => {
    setSearchParams({ query: search, page: 1 });
  };

  return (
    <div className="input-group mb-3">
      <input
        value={search}
        onChange={handleChangeSearch}
        type="text"
        className="form-control"
        placeholder="Type to search..."
      />
      <Button onClick={handleSubmitSearch}>Search</Button>
    </div>
  );
};
