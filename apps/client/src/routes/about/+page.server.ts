// src/routes/+page.server.ts

// import { SERVER_URL } from '$env/static/private';
import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../utils/fetch';

export async function load() {
    const { data } = await fetchData(
        'about-page?populate[hero][populate]=*&populate[stats_image][populate]=*&populate[mission][populate]=*&populate[what_we_do][populate][banner_image][populate]=*&populate[what_we_do][populate][cards][populate]=*&populate[vision][populate]=*&populate[ceo][populate]=*'
    );
    // 'populate[service_form][populate]=*&populate[service_offer][populate][features][populate]=*&'
    const newHome = {
        ...data,
        hero: {
            ...data.hero,
            banner_image: `${SERVER_URL}${data.hero.banner_image?.url}`
        },
        stats_image: `${SERVER_URL}${data.stats_image?.url}`,
        mission: {
            ...data.mission,
            banner_image: `${SERVER_URL}${data.mission.banner_image?.url}`
        },
        what_we_do: {
            ...data.what_we_do,
            banner_image:data.what_we_do.banner_image?.url ?  `${SERVER_URL}${data.what_we_do.banner_image?.url}` : null,
            cards: data.what_we_do.cards.map((item) => {
                return {
                    ...item,
                    icon: `${SERVER_URL}${item.icon?.url}`
                }
            })
        },
        vision: {
            ...data.vision,
            banner_image: `${SERVER_URL}${data.vision.banner_image?.url}`
        }
    }
    return { about: newHome }
}
