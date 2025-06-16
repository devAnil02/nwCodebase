// src/routes/+page.server.ts

import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../utils/fetch';

export async function load() {
  
  const { data } = await fetchData(
    'global-setting?populate[menus][populate]=*&populate[quick_links][populate][menus][populate]=*&populate[company_links][populate][menus][populate]=*&populate[social_links]populate=*&populate[scam_types]populate=*&populate[currency_types]populate=*&populate=logo'
  );

  const newLogo = `${SERVER_URL}${data.logo.url}`

  return {
    ...data,
    logo: newLogo
  }
}
