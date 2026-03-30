import axios from "axios";

export async function classifyWithML(payload) {
  const mlServiceUrl = process.env.ML_SERVICE_URL;

  if (!mlServiceUrl) {
    throw new Error("ML_SERVICE_URL is not configured");
  }

  const response = await axios.post(`${mlServiceUrl}/predict`, payload, {
    timeout: Number(process.env.REQUEST_TIMEOUT_MS || 10000)
  });

  return response.data;
}

