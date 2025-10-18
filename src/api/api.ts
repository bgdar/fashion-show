import axios from "axios";

/**
 * api connect server 
  */
export const api  = axios.create({
    baseURL : "http://127.0.0.1:5005", // untuk api dari server ( flask)
  timeout : 10000,
    headers : {
    "Content-Type" : "application/json"
  }
})
