// src/routes/+page.server.ts

import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../utils/fetch';
//  blacklist
// : 
// companies
// : 
// Array(4)
// 0
// : 
// createdAt
// : 
// "2025-06-13T05:53:14.128Z"
// description
// : 
// "Promised 300% returns on crypto investments within 30 days. Victims reported being unable to withdraw funds after initial deposits. Website suddenly went offline in March 2023."
// documentId
// : 
// "x3wcwl7r4ttnye3vov2qgs57"
// id
// : 
// 2
// logo
// : 
// {id: 59, documentId: 'f6enmf3yk4t8n0gq80xfabah', name: 'image.png', alternativeText: null, caption: null, …}
// losses
// : 
// "$3.2M+"
// name
// : 
// "CryptoFuture Investments"
// publishedAt
// : 
// "2025-06-13T05:53:14.145Z"
// reported
// : 
// "142 times"
// tags
// : 
// (2) [{…}, {…}]
// updatedAt
// : 
// "2025-06-13T05:53:14.128Z"
// [[Prototype]]
// : 
// Object
// 1
// : 
// {id: 9, documentId: 'neaokvaz3wd8eqhov2wqvcct', name: 'IRS Tax Department', description: 'Callers threaten arrest for unpaid taxes unless im…cy. Uses spoofed caller IDs to appear legitimate.', reported: '412 times ', …}
// 2
// : 
// {id: 4, documentId: 'pptw56dxihhr11hx7ug301dz', name: 'TradeMaster Pro', description: 'Fake forex trading platform that manipulates chart… Aggressive sales tactics with fake testimonials.', reported: '89 times', …}
// 3
// : 
// {id: 6, documentId: 'ukl2y9bxmeuzkozqblln2pdr', name: 'Microsoft Tech Support', description: 'Callers claim to be from Microsoft reporting virus…ecessary services. Often targets elderly victims.', reported: '328 times ', …}
// length
// : 
// 4
// [[Prototype]]
// : 
// Array(0)
// description
// : 
// "We maintain this list to protect consumers from fraudulent businesses and scam websites. These entities have been reported multiple times for unethical practices, financial scams, or failure to deliver promised services. Always verify before engaging with unknown companies.\n"
// heading
// : 
// "Blacklisted Companies & Websites"
// id
// : 
// 4
// [[Prototype]]
// : 
// Object
// blacklist_imposter
// : 
// companies
// : 
// Array(4)
// 0
// : 
// {id: 9, documentId: 'neaokvaz3wd8eqhov2wqvcct', name: 'IRS Tax Department', description: 'Callers threaten arrest for unpaid taxes unless im…cy. Uses spoofed caller IDs to appear legitimate.', reported: '412 times ', …}
// 1
// : 
// {id: 2, documentId: 'x3wcwl7r4ttnye3vov2qgs57', name: 'CryptoFuture Investments', description: 'Promised 300% returns on crypto investments within…its. Website suddenly went offline in March 2023.', reported: '142 times', …}
// 2
// : 
// {id: 6, documentId: 'ukl2y9bxmeuzkozqblln2pdr', name: 'Microsoft Tech Support', description: 'Callers claim to be from Microsoft reporting virus…ecessary services. Often targets elderly victims.', reported: '328 times ', …}
// 3
// : 
// {id: 4, documentId: 'pptw56dxihhr11hx7ug301dz', name: 'TradeMaster Pro', description: 'Fake forex trading platform that manipulates chart… Aggressive sales tactics with fake testimonials.', reported: '89 times', …}
// length
// : 
// 4 
// fraud_tool
// : 
// description
// : 
// "Protect yourself with these essential tools and resources to identify scams before they happen and recover funds if you've been victimized."
// heading
// : 
// "Fraud Prevention Tools"
// id
// : 
// 2
// tools
// : 
// Array(4)
// 0
// : 
// description
// : 
// "Verify if a website has been reported for scams before making purchases or sharing personal information."
// heading
// : 
// "Scam Website Checker"
// icon
// : 
// {id:
export async function load() {
    const { data } = await fetchData(
        'safety-page?populate[blacklist][populate][companies][populate]=*&populate[blacklist_imposter][populate][companies][populate]=*&populate[fraud_tool][populate][tools][populate]=*&populate[report_form][populate]=*'
    );

    return {
        ...data,
        blacklist: {
            ...data.blacklist,
            companies: data.blacklist.companies?.map((company) => ({
                ...company,
                logo: company.logo?.url ? `${SERVER_URL}${company.logo?.url}` : null,
            })),
        },
        blacklist_imposter: {
            ...data.blacklist_imposter,
            companies: data.blacklist_imposter.companies?.map((company) => ({
                ...company,
                logo: company.logo?.url ? `${SERVER_URL}${company.logo?.url}` : null,
            })),
        },
        fraud_tool: {
            ...data.fraud_tool,
            tools: data.fraud_tool.tools?.map((tool) => ({
                ...tool,
                icon: tool.icon?.url ? `${SERVER_URL}${tool.icon?.url}` : null,
            })),
        },
        

    }
}
