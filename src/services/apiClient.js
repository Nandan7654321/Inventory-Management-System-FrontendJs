import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export function getErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Cannot reach the server. Is the backend running?";
    }
    const data = error.response.data;
    if (data?.message) return data.message;
    if (data?.title) return data.title;
  }
  return "Something went wrong. Please try again.";
}

export default apiClient;
