import fs from "node:fs";

export default ({ env }) => {
  const sslEnabled = env("ENABLE_SSL", "false") === "true"; // Example env var to enable/disable
  const sslKeyPath = env("SSL_KEY_PATH", null);
  const sslCertPath = env("SSL_CERT_PATH", null);

  let sslConfig = {};
  if (sslEnabled && sslKeyPath && sslCertPath) {
    try {
      sslConfig = {
        key: fs.readFileSync(sslKeyPath),
        cert: fs.readFileSync(sslCertPath),
      };
      console.log("SSL configuration loaded successfully for Strapi.");
    } catch (error) {
      console.error(
        "Error loading SSL certificate/key files for Strapi:",
        error,
      );
      sslConfig = {};
    }
  }

  const PORT = env.int("PORT", 1337);

  return {
    host: env("HOST", "0.0.0.0"),
    app: {
      keys: env.array("APP_KEYS"),
    },
    port: PORT,

    url: sslEnabled
      ? env("URL", "https://allcarservice.co.uk")
      : env("http://localhost:" + PORT, "http://localhost:1337"),

    webhooks: {
      populateRelations: env.bool("WEBHOOKS_POPULATE_RELATIONS", false),
    },
    ssl: sslConfig,
  };
};
