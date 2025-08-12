import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalCards extends Struct.ComponentSchema {
  collectionName: 'components_global_cards';
  info: {
    displayName: 'cards';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface GlobalChildrens extends Struct.ComponentSchema {
  collectionName: 'components_global_childrens';
  info: {
    displayName: 'childrens';
  };
  attributes: {
    label: Schema.Attribute.String;
    slug: Schema.Attribute.Relation<'oneToOne', 'api::page-slug.page-slug'>;
  };
}

export interface GlobalCommonSection extends Struct.ComponentSchema {
  collectionName: 'components_global_common_sections';
  info: {
    displayName: 'Common Section';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface GlobalCompanyCard extends Struct.ComponentSchema {
  collectionName: 'components_global_company_cards';
  info: {
    displayName: 'company_card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images'>;
    loses: Schema.Attribute.String;
    name: Schema.Attribute.String;
    reported: Schema.Attribute.String;
    tags: Schema.Attribute.Component<'global.tags', true>;
  };
}

export interface GlobalCompanyLinks extends Struct.ComponentSchema {
  collectionName: 'components_global_company_links';
  info: {
    displayName: 'company_links';
  };
  attributes: {
    heading: Schema.Attribute.String;
    menus: Schema.Attribute.Component<'global.menus', true>;
  };
}

export interface GlobalGrowthCard extends Struct.ComponentSchema {
  collectionName: 'components_global_growth_cards';
  info: {
    description: '';
    displayName: 'growth_card';
  };
  attributes: {
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface GlobalHeadDesc extends Struct.ComponentSchema {
  collectionName: 'components_global_head_descs';
  info: {
    displayName: 'head_desc';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface GlobalIntroCard extends Struct.ComponentSchema {
  collectionName: 'components_global_intro_cards';
  info: {
    displayName: 'intro_card';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    bottom_description: Schema.Attribute.String;
    description: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface GlobalMenus extends Struct.ComponentSchema {
  collectionName: 'components_global_menus';
  info: {
    description: '';
    displayName: 'menus';
  };
  attributes: {
    childrens: Schema.Attribute.Component<'global.childrens', true>;
    label: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    slug: Schema.Attribute.Relation<'oneToOne', 'api::page-slug.page-slug'>;
  };
}

export interface GlobalPlanCard extends Struct.ComponentSchema {
  collectionName: 'components_global_plan_cards';
  info: {
    displayName: 'plan_card';
  };
  attributes: {
    best_plan: Schema.Attribute.Boolean;
    features: Schema.Attribute.Component<'section.features', true>;
    heading: Schema.Attribute.String;
    price: Schema.Attribute.String;
  };
}

export interface GlobalScamType extends Struct.ComponentSchema {
  collectionName: 'components_global_scam_types';
  info: {
    displayName: 'scam_type';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

export interface GlobalSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    is_crawler_stopped: Schema.Attribute.Boolean;
    meta_description: Schema.Attribute.Text &
      Schema.Attribute.CustomField<'global::textarea-with-counter'>;
    meta_title: Schema.Attribute.String;
  };
}

export interface GlobalSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_global_social_links';
  info: {
    displayName: 'social_links';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['Instagram', 'Facebook', 'Tiktok', 'Youtube', 'Twitter']
    >;
    url: Schema.Attribute.String;
  };
}

export interface GlobalTableContent extends Struct.ComponentSchema {
  collectionName: 'components_global_table_contents';
  info: {
    displayName: 'table_content';
  };
  attributes: {
    label: Schema.Attribute.String;
    sectionId: Schema.Attribute.String;
  };
}

export interface GlobalTags extends Struct.ComponentSchema {
  collectionName: 'components_global_tags';
  info: {
    displayName: 'tags';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

export interface SectionArticles extends Struct.ComponentSchema {
  collectionName: 'components_section_articles';
  info: {
    displayName: 'articles';
  };
  attributes: {
    blogs: Schema.Attribute.Relation<'oneToMany', 'api::blog.blog'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionBannerLabels extends Struct.ComponentSchema {
  collectionName: 'components_section_banner_labels';
  info: {
    displayName: 'banner_labels';
  };
  attributes: {
    bottom_label: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    top_label: Schema.Attribute.String;
  };
}

export interface SectionBlacklist extends Struct.ComponentSchema {
  collectionName: 'components_section_blacklists';
  info: {
    description: '';
    displayName: 'blacklist';
  };
  attributes: {
    companies: Schema.Attribute.Relation<'oneToMany', 'api::company.company'>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface SectionCeo extends Struct.ComponentSchema {
  collectionName: 'components_section_ceos';
  info: {
    displayName: 'ceo';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    heading: Schema.Attribute.String;
  };
}

export interface SectionContactForm extends Struct.ComponentSchema {
  collectionName: 'components_section_contact_forms';
  info: {
    displayName: 'contact_form';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    form_heading: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionFaq extends Struct.ComponentSchema {
  collectionName: 'components_section_faqs';
  info: {
    displayName: 'faq';
  };
  attributes: {
    description: Schema.Attribute.Text;
    faqs: Schema.Attribute.Relation<'oneToMany', 'api::faq.faq'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionFeatures extends Struct.ComponentSchema {
  collectionName: 'components_section_features';
  info: {
    description: '';
    displayName: 'features';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
  };
}

export interface SectionFraudTool extends Struct.ComponentSchema {
  collectionName: 'components_section_fraud_tools';
  info: {
    displayName: 'fraud_tool';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    tools: Schema.Attribute.Component<'global.cards', true>;
  };
}

export interface SectionGrowth extends Struct.ComponentSchema {
  collectionName: 'components_section_growths';
  info: {
    displayName: 'growth';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cards: Schema.Attribute.Component<'global.growth-card', true>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionHero extends Struct.ComponentSchema {
  collectionName: 'components_section_heroes';
  info: {
    description: '';
    displayName: 'hero';
  };
  attributes: {
    animation_words: Schema.Attribute.String;
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    banner_labels: Schema.Attribute.Component<'section.banner-labels', true>;
    bottom_description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'section.features', true>;
    heading: Schema.Attribute.String;
    ratings: Schema.Attribute.Component<'section.rating', true>;
    slide: Schema.Attribute.Component<'section.slide', false>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionIntroduction extends Struct.ComponentSchema {
  collectionName: 'components_section_introductions';
  info: {
    description: '';
    displayName: 'introduction';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    bottom_description: Schema.Attribute.String;
    description: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    intro_card: Schema.Attribute.Component<'global.intro-card', false>;
    mobile_banner: Schema.Attribute.Media<'images'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionPlans extends Struct.ComponentSchema {
  collectionName: 'components_section_plans';
  info: {
    description: '';
    displayName: 'plans';
  };
  attributes: {
    cards: Schema.Attribute.Component<'global.plan-card', true>;
    contact_form: Schema.Attribute.Component<'section.contact-form', false>;
    heading: Schema.Attribute.String;
    showcase_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionRating extends Struct.ComponentSchema {
  collectionName: 'components_section_ratings';
  info: {
    displayName: 'rating';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<['Google', 'Trustpilot']>;
    rating_count: Schema.Attribute.Decimal;
    reviews_count: Schema.Attribute.String;
  };
}

export interface SectionScamTypes extends Struct.ComponentSchema {
  collectionName: 'components_section_scam_types';
  info: {
    description: '';
    displayName: 'scam_types';
  };
  attributes: {
    description: Schema.Attribute.Text;
    hover_svg: Schema.Attribute.Text;
    label: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface SectionServiceForm extends Struct.ComponentSchema {
  collectionName: 'components_section_service_forms';
  info: {
    displayName: 'service_form';
  };
  attributes: {
    features: Schema.Attribute.Component<'section.features', true>;
    heading: Schema.Attribute.String;
    scam_types: Schema.Attribute.Component<'global.scam-type', false>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionServiceOffer extends Struct.ComponentSchema {
  collectionName: 'components_section_service_offers';
  info: {
    description: '';
    displayName: 'service_offer';
  };
  attributes: {
    features: Schema.Attribute.Component<'section.features', true>;
    heading: Schema.Attribute.String;
    scam_types: Schema.Attribute.Component<'section.scam-types', true>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionSlide extends Struct.ComponentSchema {
  collectionName: 'components_section_slides';
  info: {
    description: '';
    displayName: 'slide';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    banner_labels: Schema.Attribute.Component<'section.banner-labels', true>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionStats extends Struct.ComponentSchema {
  collectionName: 'components_section_stats';
  info: {
    displayName: 'stats';
  };
  attributes: {
    count: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    text: Schema.Attribute.String;
  };
}

export interface SectionTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_section_testimonials';
  info: {
    displayName: 'testimonials';
  };
  attributes: {
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface SectionTimeline extends Struct.ComponentSchema {
  collectionName: 'components_section_timelines';
  info: {
    description: '';
    displayName: 'timeline';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<'files' | 'videos'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SectionWhatWeDo extends Struct.ComponentSchema {
  collectionName: 'components_section_what_we_dos';
  info: {
    description: '';
    displayName: 'what_we_do';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    bottom_left_msg: Schema.Attribute.Text;
    cards: Schema.Attribute.Component<'global.cards', true>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
    top_left_msg: Schema.Attribute.Text;
    top_right_msg: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global.cards': GlobalCards;
      'global.childrens': GlobalChildrens;
      'global.common-section': GlobalCommonSection;
      'global.company-card': GlobalCompanyCard;
      'global.company-links': GlobalCompanyLinks;
      'global.growth-card': GlobalGrowthCard;
      'global.head-desc': GlobalHeadDesc;
      'global.intro-card': GlobalIntroCard;
      'global.menus': GlobalMenus;
      'global.plan-card': GlobalPlanCard;
      'global.scam-type': GlobalScamType;
      'global.seo': GlobalSeo;
      'global.social-links': GlobalSocialLinks;
      'global.table-content': GlobalTableContent;
      'global.tags': GlobalTags;
      'section.articles': SectionArticles;
      'section.banner-labels': SectionBannerLabels;
      'section.blacklist': SectionBlacklist;
      'section.ceo': SectionCeo;
      'section.contact-form': SectionContactForm;
      'section.faq': SectionFaq;
      'section.features': SectionFeatures;
      'section.fraud-tool': SectionFraudTool;
      'section.growth': SectionGrowth;
      'section.hero': SectionHero;
      'section.introduction': SectionIntroduction;
      'section.plans': SectionPlans;
      'section.rating': SectionRating;
      'section.scam-types': SectionScamTypes;
      'section.service-form': SectionServiceForm;
      'section.service-offer': SectionServiceOffer;
      'section.slide': SectionSlide;
      'section.stats': SectionStats;
      'section.testimonials': SectionTestimonials;
      'section.timeline': SectionTimeline;
      'section.what-we-do': SectionWhatWeDo;
    }
  }
}
