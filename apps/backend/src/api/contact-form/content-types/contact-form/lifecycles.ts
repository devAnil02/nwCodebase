import { sendLeadToSlack } from "../../../../utils/slack";

export default {
  async afterCreate(event) {
    try {
      const attrs = event?.result || event?.params?.data || {};
      await sendLeadToSlack("contact", attrs);
    } catch (e) {
      // Do not block the request; just log
      strapi.log.warn("Slack notify (contact) failed");
    }
  },
};
