import "./app.css"

import { Core } from "@strapi/strapi";
import type { StrapiApp } from "@strapi/strapi/admin";
import favicon from "../../favicon.ico";
import logo from "../../logo.png"


export default {
  config: {
    // Your existing config settings
    auth: {
      logo: logo,
    },
    menu: {
      logo: favicon,
    },
    head: {
      title: "UnScammed",
      favicon: favicon,
    },
    notifications: { releases: false },
    flags: { promoteEE: false },
    locales: [
      // 'ar',
      // 'fr',
    ],
    tutorials: false,

    translations: {
      en: {
        "Auth.form.welcome.title": "Welcome to UnScammed",
        "Auth.form.welcome.subtitle": "Log in to your UnScammed account",
      },
    },
  },

  bootstrap(app: StrapiApp) {},

  register(strapi: Core.Strapi) {
    strapi.customFields.register({
      name: "textarea-with-counter",
      plugin: "custom",
      type: "text",
      intlLabel: {
        id: "textarea-with-counter.label",
        defaultMessage: "Textarea with Counter",
      },
      intlDescription: {
        id: "textarea-with-counter.description",
        defaultMessage:
          "A textarea field that displays a character/word count.",
      },
      components: {
        Input: async () => import("./components/TextareaWithCounter"),
      },
      options: {
        base: [],
        advanced: [],
        validator: () => ({}),
      },
    });
  },
};
