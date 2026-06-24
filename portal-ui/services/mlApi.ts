import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const predictPrice = async (data: any) => {
  console.log("Sending request:", data);

  const response = await axios.post(
    `${API_URL}/predict`,
    data,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  console.log("Response:", response.data);

  return response.data;
};