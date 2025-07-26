import axios from 'axios';

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const SHOP_APP_URL = process.env.NEXT_PUBLIC_DOMAIN;

export default axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const axiosAuth = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const createUsersAuth = axios.create({});

export const submitFormData = async (data: any, route: string) => {
  try {
    const response = await axios.post(route, data);

    // router.push(routes.auth.otp4);
  } catch (error) {
    console.error('Error submitting form:', error);
    throw error;
  }
};
