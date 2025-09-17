// apiConnector.js

import axios from "axios";

// Compute BASE_URL with a development fallback to avoid undefined base URLs
const BASE_URL =
  process.env.REACT_APP_BASE_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "");

if (!process.env.REACT_APP_BASE_URL && process.env.NODE_ENV === "development") {
  // eslint-disable-next-line no-console
  console.warn(
    "REACT_APP_BASE_URL is not set. Falling back to http://localhost:8000 for development."
  );
}

export const axiosInstance = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  withCredentials: true,
});

export const apiConnector = (method, url, bodyData, headers, params) => {
  return axiosInstance({
    method,
    url,
    data: bodyData || null,
    headers: headers || null,
    params: params || null,
  });
};





// import axios from "axios";
// 
// export const axiosInstance = axios.create({});
// 
// export const apiConnector = (method, url, bodyData, headers, params) => {
//   return axiosInstance({
//     method: `${method}`,
//     url: `${url}`,
//     data: bodyData ? bodyData : null,
//     headers: headers ? headers : null,
//     params: params ? params : null,
//   });
// };
