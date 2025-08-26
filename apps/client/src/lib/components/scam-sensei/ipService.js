// ipService.js

export async function getCountryFromIP() {
    try {
      const res = await fetch("https://ipwho.is/");
      if (!res.ok) throw new Error("Failed to fetch IP location");
  
      const data = await res.json();
  
      if (!data.success) throw new Error(data.message || "Could not determine location");
  
      // Console log for debugging
      console.log("Country Name:", data.country);
      console.log("Country Code:", data.country_code);
  
      return {
        name: data.country,
        code: data.country_code
      };
    } catch (error) {
      console.error("Error getting country from IP:", error);
      return null;
    }
  }
  