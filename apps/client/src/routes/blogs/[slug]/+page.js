import { error } from '@sveltejs/kit';
    const articles = [
		{
			id: 1,
			title: 'Romance Scam Warning',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog1.png',
			duration: '9 min read',
			slug: 'romance-scam-warning'
		},
		{
			id: 2,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-sammer'
		},
		{
			id: 3,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		},
		{
			id: 4,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		},
		{
			id: 5,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		}
	];
  
    export function load({ params }) {
        const article = articles.find((a) => a.slug === params.slug);
        if (!article) throw error(404, 'Article not found');
        return { article };
    }

    