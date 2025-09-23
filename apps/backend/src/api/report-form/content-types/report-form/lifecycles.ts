import { sendLeadToSlack } from "../../../../utils/slack";

export default {
  async afterCreate(event) {
    try {
      const attrs = event?.result || event?.params?.data || {};
      await sendLeadToSlack("report", attrs);
    } catch (e) {
      strapi.log.warn("Slack notify (report) failed");
    }
  },
};
