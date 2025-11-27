import axios from "axios";
import { getApiUrl } from "../store/apiStore";

export async function predictFraud(transactionData) {
  try {
    const API_BASE = getApiUrl();
    const response = await axios.post(`${API_BASE}/predict`, transactionData);
    return response.data;
  } catch (error) {
    console.error("Prediction failed:", error);
    return { error: true };
  }
}
