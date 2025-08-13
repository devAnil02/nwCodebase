import { getCountryFromIP } from "./ipService";

const BASE_URL = "https://web-api-dev.unscammed.com/api";

export async function getPlans({ data }) {
  try {
    let country = null;
    try {
      country = await getCountryFromIP();
    } catch (err) {
      console.error("Failed to get country:", err.message);
    }

    const query = data && country?.code ? `?country_code=${country.code}` : "";

    const res = await fetch(`${BASE_URL}/stripe/get-plans${query}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json"
      }
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Something went wrong");
    }

    const json = await res.json();

    // ✅ Transform the plans to add discount info
    const transformedPlans = json.plans.map(plan => {
      const amountNum = Number(plan.amount);
      const originalNum = Number(plan.original_price);

      return {
        ...plan,
        price: amountNum,
        originalPrice: originalNum > amountNum ? originalNum : null,
        hasDiscount: originalNum > amountNum
      };
    });

    return {
      ...json,
      plans: transformedPlans
    };

  } catch (error) {
    console.error("Error fetching plans:", error);
    throw error;
  }
}
