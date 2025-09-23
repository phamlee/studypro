import axios from "axios";
const defaultOptions = {
  baseURL: process.env.NEXT_PUBLIC_APP_API,
  timeout: 60000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
};
const BaseAPI = axios.create(defaultOptions);

export { BaseAPI };
