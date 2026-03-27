import axios from "axios";

//to read env files in vite we use import.meta.env
const BASEURL = import.meta.env.VITE_BASEURL;

const config = {
  baseURL: BASEURL,
};
const axiosClient = axios.create(config);

export default axiosClient