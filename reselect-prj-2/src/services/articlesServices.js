import axios from "axios";

const articlesApi = axios.create({
  baseURL: "https://642db3cc66a20ec9cea44565.mockapi.io/",
});

export const getArticlesService = async () => {
  const { data } = await articlesApi.get("articles");

  return data;
};

export const getSingleArticleService = async (id) => {
  const { data } = await articlesApi.get(`articles/${id}`);
  return data;
};

export const createArticleService = async (body) => {
  const { data } = await articlesApi.post("articles", body);
  return data;
};

export const deleteArticleService = async (id) => {
  const { data } = await articlesApi.delete(`articles/${id}`);
  return data;
};
