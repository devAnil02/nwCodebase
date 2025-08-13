import { getCountryFromIP } from "./ipService";

const BASE_URL = "https://web-api-dev.unscammed.com/api";

// Allowed country codes
const ALLOWED_COUNTRIES = ["US", "IN", "GB", "AU", "NZ"];

export async function getPlans({ data }) {
  try {
    let countryCode = "US"; // Default

    try {
      const detectedCountry = await getCountryFromIP();
      if (detectedCountry?.code && ALLOWED_COUNTRIES.includes(detectedCountry.code)) {
        countryCode = detectedCountry.code;
      }
    } catch (err) {
      console.error("Failed to get country:", err.message);
    }

    // If `data` param exists, use it to override (but still validate)
    if (data && ALLOWED_COUNTRIES.includes(data)) {
      countryCode = data;
    }

    const query = `?country_code=${countryCode}`;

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

    // Transform the plans to add discount info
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
      plans: transformedPlans,
      countryCode // return countryCode so you can use it in the checkout URL later
    };

  } catch (error) {
    console.error("Error fetching plans:", error);
    throw error;
  }
}
