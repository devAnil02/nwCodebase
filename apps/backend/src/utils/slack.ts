type LeadType = "contact" | "report";

function sanitize(value: unknown, max = 5000): string {
  if (typeof value !== "string") return "";
  return value.length > max ? value.slice(0, max - 1) + "…" : value;
}

function buildBlocks(type: LeadType, data: Record<string, any>) {
  const rawEnv = (process.env.APP_ENV || process.env.NODE_ENV || "").toString();
  const envLabel = rawEnv ? rawEnv.toUpperCase() : "UNKNOWN";
  const baseTitle = type === "contact" ? "New Contact Lead" : "New Scam Report";
  const title = `[${envLabel}] ${baseTitle}`;
  const name = [sanitize(data.first_name), sanitize(data.last_name)]
    .filter(Boolean)
    .join(" ");
  const email = sanitize(data.email);
  const phone = sanitize(data.phone || data.phone_no);
  const scamType = sanitize(data.scam_type);
  const details = sanitize(data.message || data.details, 3500);

  const fields: any[] = [];
  if (name) fields.push({ type: "mrkdwn", text: `*Name:*\n${name}` });
  if (email) fields.push({ type: "mrkdwn", text: `*Email:*\n${email}` });
  if (phone) fields.push({ type: "mrkdwn", text: `*Phone:*\n${phone}` });
  if (scamType) fields.push({ type: "mrkdwn", text: `*Type:*\n${scamType}` });

  if (type === "report") {
    const website = sanitize(data.website);
    const amount = sanitize(String(data.amount_lost ?? ""));
    const wallet = sanitize(data.wallet_address);
    const contactMethod = sanitize(data.contact_method);
    const scammerName = sanitize(data.scammer_name);
    if (scammerName)
      fields.push({
        type: "mrkdwn",
        text: `*Scammer/Business:*\n${scammerName}`,
      });
    if (website)
      fields.push({ type: "mrkdwn", text: `*Website:*\n${website}` });
    if (contactMethod)
      fields.push({
        type: "mrkdwn",
        text: `*Contacted via:*\n${contactMethod}`,
      });
    if (amount)
      fields.push({ type: "mrkdwn", text: `*Amount Lost:*\n${amount}` });
    if (wallet) fields.push({ type: "mrkdwn", text: `*Wallet:*\n${wallet}` });
  }

  const blocks: any[] = [
    { type: "header", text: { type: "plain_text", text: title } },
    { type: "section", fields },
  ];

  if (details) {
    blocks.push({ type: "divider" });
    blocks.push({
      type: "section",
      text: { type: "mrkdwn", text: `*Details:*\n${details}` },
    });
  }

  blocks.push({
    type: "context",
    elements: [
      { type: "mrkdwn", text: `Submitted: ${new Date().toISOString()}` },
      { type: "mrkdwn", text: `Env: ${envLabel}` },
    ],
  });

  return blocks;
}

export async function sendLeadToSlack(
  type: LeadType,
  data: Record<string, any>
) {
  const webhook = process.env.SLACK_WEBHOOK_URL;
  if (!webhook) {
    strapi.log.warn(
      "SLACK_WEBHOOK_URL is not set; skipping Slack notification"
    );
    return;
  }

  const text = type === "contact" ? "New Contact Lead" : "New Scam Report";
  const blocks = buildBlocks(type, data);

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, blocks }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      strapi.log.error(`Slack webhook failed: ${res.status} ${body}`);
    }
  } catch (err) {
    strapi.log.error("Slack webhook error", err);
  }
}
