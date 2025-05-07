<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import '$lib/styles/home.css';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import BlogCard from '$lib/components/BlogCard.svelte';
	export let data;
	const articles = [
		{
			id: 1,
			title: 'Romance Scam Warning',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: '/blog1.png',
			duration: '9 min read',
			slug: 'romance-scam-warning'
		},
		{
			id: 2,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: '/blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-sammer'
		},
		{
			id: 3,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: '/blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		},
		{
			id: 4,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: '/blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		},
		{
			id: 5,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: '/blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		}
	];

	let tags = [
		{
			id: 1,
			name: 'Romance Scam',
			slug: 'romance-scam'
		},
		{
			id: 2,
			name: 'Online Dating Scam',
			slug: 'online-dating-scam'
		},
		{
			id: 3,
			name: 'Love Fraud',
			slug: 'love-fraud'
		},
		{
			id: 4,
			name: 'Romance Scammer Red Flags',
			slug: 'romance-scammer-red-flags'
		},
		{
			id: 5,
			name: 'Video Call Blackmail',
			slug: 'video-call-blackmail'
		}
	];
</script>

<Wrapper>
	<article>
		<div class="top-content">
			<div class="left-content">
				<h1>{data.article.title}:</h1>
				<h4>Real Story and How to Protect Yourself</h4>
				<p>
					Learn how a real romance scam unfolded and what red flags to watch for. Discover how
					scammers operate, what they can do with your phone number, and how to protect yourself
					from love fraud.
				</p>
				<!-- tags -->
				<div class="chips">
					{#each tags as tag}
						<a href="/" class="chip">{tag.name}</a>
					{/each}
				</div>
				<div class="share">
					<img src="/Share.svg" alt="share" /> Share:
					<span>
						<a href="/" target="_blank"> <img src="/instagram.svg" alt="insta" /></a>
						<a href="/" target="_blank"> <img src="/twitter.svg" alt="twitter" /></a>
						<a href="/" target="_blank"> <img src="/whatsapp.svg" alt="whatsapp" /></a>
						<a href="/" target="_blank"> <img src="/telegram.svg" alt="telegram" /></a>
						<a href="/" target="_blank"> <img src="/linkdin.svg" alt="linkdin" /></a>
					</span>
				</div>
				<div class="article-img">
					<img src={'/' + data.article.image} alt={data.article.title} width="100%" />
				</div>
				<div class="inner">
					<h3>Caught in a Romance Scam: A Real Story and How to Stay Safe</h3>
					<p>
						Romance scams are more common than most of us think. Often, they don’t start with
						flowers and sweet nothings. Sometimes, they begin with a random phone call and end in
						emotional and financial devastation. I want to share a real-life story that happened to
						a close friend of mine in the U.S. His name is James. He's a smart, successful guy who
						recently got engaged.
					</p>
					<h6>
						What happened to James could happen to anyone. His story is a wake-up call for all of
						us.
					</h6>
					<h4>The Story: A Scam That Started With Love and Ended in Fear</h4>
					<p>
						James lives in California and recently got engaged to his long-time girlfriend, Emily.
						Everything seemed perfect until one afternoon, Emily received a call from an unknown
						number. The person on the other end claimed to be an old friend of James and asked a few
						vague questions about him.
					</p>
					<p>
						Concerned, Emily told James about the call. He, feeling curious and a bit cautious,
						decided to call the number back. The person on the other end seemed friendly and
						persuasive. “Hey man, I have something to show you, let’s jump on a video call real
						quick,” the scammer said casually.
					</p>
					<p>
						Thinking it might genuinely be someone from the past, James agreed. But what happened
						next shocked him to the core.
					</p>
					<p>
						As soon as the video call connected, James found himself staring at a topless woman on
						the other end. Before he could even process what was happening, the call ended. Minutes
						later, the same number sent him a message: “We recorded everything. Pay us or we’ll send
						this video to your fiancée, your family, your employer, everyone.” James was devastated.
						He hadn’t done anything wrong, but now he was caught in a trap. His mind spiraled into
						fear and panic. What if they followed through? What if his relationship or career got
						ruined over something he didn’t even choose to be part of?
					</p>
				</div>
			</div>
			<div class="sidebar">
				<h5>In this article</h5>
				<ul>
					<li><a href="#1">Romance Scam</a></li>
					<li><a href="#2">Red Flags</a></li>
					<li><a href="#3">Emotional Side</a></li>
					<li><a href="#4"> Protect Yourself</a></li>
				</ul>
			</div>
		</div>

		<div class="full-content">
			<h4 id="1">What Is a Romance Scam?</h4>
			<p>
				A romance scam, also known as catfishing or love fraud, is when a scammer pretends to be
				romantically interested in someone to manipulate them emotionally, gain their trust, and
				ultimately exploit them. Usually, it’s for money, but sometimes for compromising photos or
				videos, like in James’ case. These scams can happen over dating apps, social media, or even
				random phone calls and texts. They often involve fake profiles, sweet talk, flattery, and
				sometimes explicit content to lure victims into a trap. In James' situation, the scam had a
				slightly different twist. The scammer used a fake friendship and manipulated a video call
				situation to create damaging content for blackmail.
			</p>
			<img src="/scam.svg" alt="scam" style="max-height: 450px;" />
			<h4>How Do You Know If Someone Is Romance Scamming You?</h4>
			<p>
				It’s not always easy to spot a romance scam at first. That’s what makes them so effective.
				But here are some common signs:
			</p>
			<ul>
				<li>They move fast and push for emotional or romantic commitment early on.</li>
				<li>
					They avoid meeting in person and always have an excuse like military deployment or
					overseas work.
				</li>
				<li>They eventually ask for money, claiming emergencies or health issues.</li>
				<li>
					They get too personal too fast, calling you “baby” or saying they love you within days.
				</li>
				<li>Their photos seem too perfect or their stories sound overly dramatic.</li>
			</ul>

			<h4>What Can a Romance Scammer Do With Your Phone Number?</h4>
			<p>
				You might think giving someone your number is harmless, but in the wrong hands, it can be
				the start of a nightmare. Here’s what scammers can do with just your phone number:
			</p>
			<ul>
				<li>Spoof calls and impersonate you to others.</li>
				<li>Send phishing messages or links to fake websites.</li>
				<li>Trick you into compromising situations for blackmail.</li>
				<li>Track down your social media, family, or even your employer.</li>
			</ul>
			<p>
				That’s why it’s important to be cautious, especially when an unknown number asks for a video
				call or sends you a link.
			</p>

			<h4 id="2">What Are the Red Flags of a Romance Scammer?</h4>
			<p>While every scam is a bit different, these red flags are common in most romance scams:</p>
			<ul>
				<li>They avoid video calls or only show edited or fake content.</li>
				<li>They have inconsistent stories or slip up with details.</li>
				<li>They ask to switch platforms quickly, like moving from Tinder to WhatsApp.</li>
				<li>They seem overly intense, showing too much affection too soon.</li>
				<li>They become angry or manipulative when questioned.</li>
			</ul>
			<p>If you notice any of these signs, trust your gut. It’s better to be safe than sorry.</p>

			<h4 id="4">How to Protect Yourself From Romance Scams</h4>
			<p>How to Protect Yourself From Romance Scams</p>
			<ol>
				<li>Take your time. Real relationships develop slowly. Don’t rush into anything online.</li>
				<li>Verify their identity. Use reverse image searches to check profile photos.</li>
				<li>
					Avoid sharing compromising content. Never send intimate photos or accept video calls from
					strangers.
				</li>
				<li>
					Limit personal information. Be cautious about sharing your number, workplace, or family
					details.
				</li>
				<li>
					Report suspicious behavior. Use the platform’s report feature and notify the FTC or local
					authorities.
				</li>
				<li>
					Talk to someone you trust. If something feels off, share it with a friend or family
					member. Don’t isolate yourself.
				</li>
			</ol>

			<h4 id="3">The Emotional Side of Romance Scams</h4>
			<p>
				Romance scams hurt more than just your bank account. They play on trust, emotions, and
				vulnerability. Victims often feel ashamed or embarrassed, but it’s important to remember
				that it can happen to anyone. Even smart, tech-savvy people like James can be caught off
				guard. If this happens to you, know that you’re not alone and it’s not your fault. Talking
				about it, reporting it, and seeking support is the first step to healing and stopping these
				scams from continuing.
			</p>

			<h4>Final Thoughts: Stay Safe, Stay Smart</h4>
			<p>
				Romance scammers are getting more creative. They’re no longer just hiding behind fake dating
				profiles. They’re calling, texting, and video-chatting their way into people’s lives. James’
				story is a powerful reminder. A moment of curiosity or trust can quickly turn into fear and
				regret. But by staying informed and cautious, we can protect ourselves and those we care
				about. Have you ever encountered a romance scam or a suspicious message like this? Share
				your story or tips below and help someone else avoid becoming the next victim.
			</p>

			<h4>What Are the Red Flags of a Romance Scammer?</h4>
			<p>While every scam is a bit different, these red flags are common in most romance scams:</p>
			<ul>
				<li>They avoid video calls or only show edited or fake content.</li>
				<li>They have inconsistent stories or slip up with details.</li>
				<li>They ask to switch platforms quickly, like moving from Tinder to WhatsApp.</li>
				<li>They seem overly intense, showing too much affection too soon.</li>
				<li>They become angry or manipulative when questioned..</li>
			</ul>
			<p>If you notice any of these signs, trust your gut. It’s better to be safe than sorry.</p>
		</div>

		<section class="featured_articles">
			<h2>Featured Articles</h2>
			<div class="articles">
				{#each articles as article (article.id)}
					<BlogCard {article} />
				{/each}
			</div>
		</section>
	</article>
</Wrapper>
<FreeServices />
<ScamTypes />

<style>
	.top-content {
		border-bottom: 1px solid #b3b3b3;
		display: grid;
		grid-template-columns: 1fr 30%;
		gap: 0 4rem;
		padding: clamp(3rem, 5vw, 2rem) 0;
		h1 {
			font-size: clamp(1.8rem, 4vw, 2.25rem); /* Adjusted from var(--font-size-36) */
			color: var(--blue-color);
		}
		h4 {
			font-size: clamp(1.3rem, 3vw, 1.625rem); /* Adjusted from var(--font-size-26) */
			font-weight: 500;
		}
		.left-content {
			h4 {
				padding-block: 0.5rem;
			}
			p {
				font-weight: 350;
				padding-block: 0.5rem;
			}
		}
		p {
			font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
			width: clamp(88%, 2vw, 100%);
		}
		.chips {
			display: flex;
			flex-wrap: wrap;
			gap: 0.5rem;
			margin-top: 1rem;

			.chip {
				background-color: var(--white-color);
				padding: 0.6rem 0.8rem; /* Slightly reduced */
				border-radius: 4rem;
				border: 1px solid var(--blue-color);
				color: var(--blue-color);
				font-size: clamp(0.75rem, 2vw, 0.875rem); /* Adjusted from var(--font-size-14) */
				font-weight: 500;
				transition: all 0.3s ease-in-out;
				box-sizing: border-box;
			}
		}
		.share {
			font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
			display: flex;
			align-items: center;
			padding-top: 1rem;
			gap: 5px;
			a {
				padding-inline: 0.03rem;
			}
		}
		.article-img {
			margin-block: 1rem;
			border-radius: 1rem;
			overflow: hidden;
			object-fit: cover;
			aspect-ratio: 16/9;
		}
		.inner {
			h3 {
				font-size: clamp(1.8rem, 4vw, 2.25rem); /* Adjusted from var(--font-size-36) */
			}
			h6 {
				color: #333333;
				font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
				margin-top: 1rem;
			}
			h4 {
				font-size: clamp(1.3rem, 3vw, 1.625rem); /* Adjusted from var(--font-size-26) */
				margin: 1.3rem 0 0.6rem;
				font-weight: 600;
			}
			p {
				width: 100%;
				color: #6d6e76;
				font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
			}
		}
	}
	.full-content {
		border-bottom: 1px solid #b3b3b3;
		padding: 0 0 clamp(3rem, 5vw, 2rem);
		h4 {
			font-size: clamp(1.3rem, 3vw, 1.625rem); /* Adjusted from var(--font-size-26) */
			margin: 1.3rem 0 0.6rem;
		}
		p {
			width: 100%;
			color: #6d6e76;
			font-size: clamp(0.9rem, 2vw, 1rem); /* Added responsive sizing */
		}
		img {
			margin: 0 auto;
			display: block;
			max-width: 100%;
			height: auto;
		}
		ul, ol {
			padding-left: 1rem;
			li {
				color: #161722;
				font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
				margin-block: 0.8rem;
			}
		}
		ul li {
			list-style: disc;
		}
		ol li {
			list-style: number;
		}
	}
	.featured_articles {
		padding: 1rem 0 2rem;
		h2 {
			color: var(--blue-color);
			font-size: clamp(1.5rem, 3vw, 2rem); /* Added responsive sizing */
		}
	}
	.sidebar {
		border: 1px solid var(--border-color);
		padding: 1rem;
		border-radius: 0.5rem;
		height: fit-content;
		h5 {
			font-size: clamp(1.1rem, 2.5vw, 1.5rem); /* Adjusted from var(--font-size-24) */
			font-weight: 400;
		}
		ul {
			padding: 1rem;
			li {
				font-weight: 600;
				margin-bottom: 0.5rem;
				font-size: clamp(0.9rem, 2vw, 1rem); /* Added responsive sizing */
				&:hover {
					color: var(--blue-color);
					list-style: disc;
				}
			}
		}
	}
	.articles {
		margin-block: 1rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
		gap: 1rem;
	}

	/* Responsive adjustments */
	@media only screen and (max-width: 1500px) {
		article {
			padding-inline: 1rem;
		}
	}
	@media only screen and (max-width: 991px) {
		.top-content {
			grid-template-columns: 1fr;
			gap: 2rem;
		}
		.sidebar {
			order: -1; /* Move sidebar above content on mobile */
			margin-bottom: 2rem;
		}
	}
	@media only screen and (max-width: 600px) {
		.chips {
			gap: 0.3rem;
			.chip {
				padding: 0.4rem 0.6rem;
			}
		}
		.share {
			flex-wrap: wrap;
			gap: 0.5rem;
		}
	}
</style>
