// src/routes/+page.server.ts

// import { SERVER_URL } from '$env/static/private';
import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../utils/fetch';

export async function load() {
    const { data } = await fetchData(
        'about-page?populate=*'
    );

    console.log(data,'dat ser')
    // 'populate[service_form][populate]=*&populate[service_offer][populate][features][populate]=*&'
    const newHome = {
        ...data,
    }
    return { about: newHome }
}
