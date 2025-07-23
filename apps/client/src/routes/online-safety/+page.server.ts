import { fetchData } from '../../utils/fetch';

export async function load() {
    const { data } = await fetchData(
        'global-setting?populate[scam_types]populate=*'
    );

    return {
        scam_types: data.scam_types,
    }
}