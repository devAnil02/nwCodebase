// src/routes/+page.server.ts

// import { SERVER_URL } from '$env/static/private';
import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../utils/fetch';

export async function load() {
    const { data } = await fetchData(
        'home-page?populate[hero][populate][features][populate]=*&populate[hero][populate][slide][populate][banner_image][populate]=*&populate[hero][populate][slide][populate][logo][populate]=*&populate[hero][populate][slide][populate][banner_labels][populate]=*&populate[hero][populate][ratings][populate]=*&populate[hero][populate][banner_image][populate]=*&populate[hero][populate][banner_labels][populate]=*&populate[stats][populate]=*&populate[timeline][populate]=*&populate[introduction][populate][intro_card][populate]=*&populate[introduction][populate][banner_image][populate]=*&populate[introduction][populate][mobile_banner][populate]=*&populate[plans][populate][cards][populate][features][populate]=*&populate[plans][populate][showcase_image][populate]=*&populate[plans][populate][contact_form][populate][banner_image][populate]=*&populate[growth][populate]=*&populate[testimonial][populate][testimonials][populate]=*&populate[faq][populate]=*&populate[articles][populate][blogs][populate]=*'
    );
    // 'populate[service_form][populate]=*&populate[service_offer][populate][features][populate]=*&'
    const newHome = {
        ...data,
        hero: {
            ...data.hero,
            banner_image: `${SERVER_URL}${data.hero.banner_image?.url}`,
            features: data.hero.features?.map((feature: any) => ({
                ...feature,
                icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
            })),
            banner_labels: data.hero.banner_labels?.map((label: any) => ({
                ...label,
                icon: label.icon?.url ? `${SERVER_URL}${label.icon?.url}` : null,
            })),
            slide: {
                ...data.hero.slide,
                banner_image: data.hero.slide.banner_image?.url ? `${SERVER_URL}${data.hero.slide.banner_image?.url}` : null,
                banner_labels: data.hero.slide.banner_labels?.map((label: any) => ({
                    ...label,
                    icon: label.icon?.url ? `${SERVER_URL}${label.icon?.url}` : null,
                })),
                logo:data.hero.slide.logo?.url ?  `${SERVER_URL}${data.hero.slide.logo?.url}` : null
            }

        },
        stats: data.stats.map((item) => {
            return {
                ...item,
                icon: `${SERVER_URL}${item.icon?.url}`
            }
        }),
        introduction: {
            ...data.introduction,
            banner_image: `${SERVER_URL}${data.introduction.banner_image?.url}`,
            mobile_banner: `${SERVER_URL}${data.introduction.mobile_banner?.url}`,
            intro_card: {
                ...data.introduction.intro_card,
                banner_image: `${SERVER_URL}${data.introduction.intro_card?.banner_image?.url}`
            }
        },
        plans: {
            ...data.plans,
            showcase_image: data.plans.showcase_image?.url ? `${SERVER_URL}${data.plans.showcase_image?.url}` : null,
            cards: data.plans.cards.map((card) => {
                return {
                    ...card,
                    features: card.features?.map((feature: any) => ({
                        ...feature,
                        icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
                    }))
                }
            }),
            contact_form: {
                ...data.plans.contact_form,
                banner_image: data.plans.contact_form?.banner_image?.url ? `${SERVER_URL}${data.plans.contact_form?.banner_image?.url}` : null
            }
        },
        growth: {
            ...data.growth,
            banner_image: data.growth.banner_image?.url ? `${SERVER_URL}${data.growth.banner_image.url}` : null
        },
        //    service_form : {
        //         ...data.service_form,
        //         features: data.service_form.features?.map((feature: any) => ({
        //             ...feature,
        //             icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
        //         }))
        //     },
        //     service_offer: {
        //         ...data.service_offer,
        //         features: data.service_offer.features?.map((feature: any) => ({
        //             ...feature,
        //             icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
        //         }))
        //     },

        articles: {
            ...data.articles,
            blogs: data.articles.blogs?.map((blog: any) => ({
                ...blog,
                thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null,
            }))
        },
        timeline: {
            ...data.timeline,
            banner_image: data.timeline.banner_image?.url ? `${SERVER_URL}${data.timeline.banner_image?.url}` : null
        }

    }
    return { home: newHome }
}
