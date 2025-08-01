import axios from "axios";
import { getEnvVariables } from "../helpers/getEnvVariables";

const {VITE_API_URL} = getEnvVariables();

const siteApi = axios.create({
    baseURL: VITE_API_URL
});


export default siteApi;