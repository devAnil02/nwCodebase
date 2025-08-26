import { getCountryFromIP } from "./ipService";
import { PUBLIC_STRIPE_BASE_URL } from '$env/static/public';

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

    if (data && ALLOWED_COUNTRIES.includes(data)) {
      countryCode = data;
    }

    const query = `?country_code=${countryCode}`;

    const res = await fetch(`${PUBLIC_STRIPE_BASE_URL}/stripe/get-plans${query}`, {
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

    // Transform into planA and planB
    let planA = null;
    let planB = null;

    json.plans.forEach(plan => {
      const amountNum = Number(plan.amount);
      const originalNum = Number(plan.original_price);

      const hasDiscount = originalNum > amountNum;
      const monthlyAmount = amountNum / 12;
      const totalOff = hasDiscount ? originalNum - amountNum : 0;

      const transformed = {
        ...plan,
        price: amountNum,
        originalPrice: hasDiscount ? originalNum : null,
        hasDiscount,
        monthlyAmount,   // ✅ new field
        totalOff         // ✅ new field
      };

      if (plan.plan_type === "A") planA = transformed;
      if (plan.plan_type === "B") planB = transformed;
    });

    return {
      ...json,
      planA,
      planB,
      countryCode
    };

  } catch (error) {
    console.error("Error fetching plans:", error);
    throw error;
  }
}
