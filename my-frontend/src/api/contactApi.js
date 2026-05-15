import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export const getContacts = () =>
  API.get("contacts/");

export const addContact = (data) =>
  API.post("contacts/", data);

export const deleteContact = (id) =>
  API.delete(`contacts/${id}/`);

export const searchContacts = (query) =>
  API.get(`contacts/?search=${query}`);

export const updateContact = (id, data) =>
  API.put(`contacts/${id}/`, data);

export const getCategories = () =>
  API.get("categories/");