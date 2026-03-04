import { Countries } from "@/types";
import { api } from "./axios";

export const getAllCountries = async () => {
  const response = await api.get<Countries>(
    "/v3.1/all?fields=name,flags"
  );
  return response.data;
};

export const getCountryByName = async (name: string) => {
  const response = await api.get<Countries>(
    `/v3.1/name/${name}`
  );
  return response.data[0];
};