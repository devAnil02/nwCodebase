<script>
	import Faq from '$lib/components/FAQ.svelte';
	import '$lib/styles/home.css';
	import Card from './HeaderCard.svelte';

	const cardData = [
		{
			svg: '/scam-sensei/user.svg',
			data: '75%',
			desc: 'Phishing attacks target'
		},
		{ svg: '/scam-sensei/dollar.svg', data: '$1.6B', desc: 'Lost to BEC' }
	];
</script>

<section class="header">
	<div class="header-content">
		<h1>
			Stay Ahead of Scams <br /> Protect Your <span class="header-span">Business</span> and
			<span class="header-span">Team</span>
		</h1>

		<p>
			Simulate real-world scams targeting your employees and train them to spot red flags before
			it’s too late.
		</p>
		<button class="btn-lg btn-secondary btn">Get started</button>
		<div class="stats-container">
			<div class="stat-item">
				<div class="avatars">
					<img src="/images/avatar-1.png" alt="User 1" />
					<img src="/images/avatar-2.png" alt="User 2" />
					<img src="/images/avatar-3.png" alt="User 3" />
				</div>
				<div id="customers" class="stat-text">
					<div class="number">2,291</div>
					<div class="label">Happy Customers</div>
				</div>
			</div>
			<div class="divider"></div>
			<div id="ratings" class="stat-item">
				<div class="rating-number">4.8/5</div>
				<div class="rating-stars">
					★★★★☆
					<span class="label">Rating</span>
				</div>
			</div>
		</div>
	</div>
	<div class="header-image">
		<img src="/scam-sensei/header-group.svg" alt="" />
		<div class="header-card-1">
			<Card
			icon={cardData[0].svg}
			
			title={cardData[0].data}
			description={cardData[0].desc}
		/>
		</div>
		<div class="header-card-2">
			<Card
			
			icon={cardData[1].svg}
			
			title={cardData[1].data}
			description={cardData[1].desc}
		/>
		</div>
		
	</div>
</section>

<style>
	.header-image {
		position: relative; /* anchor for absolute children */
	}
	
	.header-card-1 {

	
	
		position: absolute;
		top: 10%;
		left: 10%;
	}
	.header {
		background: linear-gradient(180deg, #D8EBFE 0%, #EFF6FF 100%);

		height: 100%;
		width: 100%;
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		aspect-ratio: 16/9;
		display: flex;
	}
	.header-content {
		display: flex;
		flex-direction: column;
		padding: 135px 100px 70px 100px;

		height: 100%;
		width: 50%;
	}
	.header h1 {
		font-weight: 700;
		font-style: Bold;
		font-size: 60px;
		color: #102051;

		line-height: 74px;
		letter-spacing: 0%;
	}
	.curve {
		opacity: 1;

		border-width: 3px;

		transform: rotate(-0.14deg);
	}

	p {
		font-weight: 400;
		font-style: Regular;
		font-size: 20px;
		color: var(--light-gray);
		line-height: 30px;
		letter-spacing: 0%;
		margin-top: 20px;
	}
	.header-span {
		color: var(--blue-color);

		font-weight: 700;
		font-style: Bold;
		font-size: 64px;

		line-height: 74px;
		letter-spacing: 0%;

		font-weight: 700;
		font-style: Bold;
		font-size: 64px;

		line-height: 74px;
		letter-spacing: 0%;
	}

	button {
		width: fit-content;
		margin: 36px 0 42px 0;

		font-weight: 700;
		font-style: Bold;
		font-size: 18px;

		line-height: 100%;
		letter-spacing: 0%;
	}
	.stats-container {
		display: flex;
		align-items: center;

		padding: 20px 0px;
		border-radius: 12px;
		font-family: sans-serif;
		gap: 30px;
	}

	.stat-item {
		display: flex;

		gap: 12px;
	}

	.avatars {
		display: flex;
	}

	.avatars img {
		width: 52px;
		height: 52px;
		border-radius: 50%;
		border: 3px solid #d8ebfe;
		margin-left: -10px;
	}

	.avatars img:first-child {
		margin-left: 0;
	}

	.stat-text .number {
		font-weight: bold;
		font-size: 22px;
		color: #102051;
	}

	.stat-text .label,
	.rating-stars .label {
		color: #2766dc;
		font-weight: 500;
		font-size: 14px;
	}
	#ratings {
		display: flex;
		flex-direction: column;

		gap: 8px;
	}
	#customers {
		display: flex;
		flex-direction: column;

		justify-content: start;
		gap: 8px;
	}

	.rating-number {
		font-weight: bold;
		font-size: 1.25rem;
	}

	.rating-stars {
		display: flex;
		align-items: center;
		gap: 6px;
		color: orange;
		font-size: 1rem;
	}

	.divider {
		height: 40px;
		width: 1px;
		background: #ccc;
	}
	/* .header-image {
		display: none;
	} */

	@media (max-width: 1500px) {
		.header-content {
			width: 52%;
		}
	}
	@media (max-width: 1400px) {
		.header-content {
			padding: 100px 80px 50px 80px;
			width: 55%;
		}
	}
	@media (max-width: 1250px) {
		.header-content {
			width: 55%;
		}
		.header h1 {
			font-size: 58px;
			color: #102051;

			line-height: 65px;
		}
		.header-span {
			font-size: 58px;
			line-height: 65px;
		}
		button {
			margin: 28px 0 32px 0;
		}
	}
	@media (max-width: 1200px) {
		.header-content {
			padding: 50px 80px 50px 40px;
		}
		button {
			margin: 24px 0 20px 0;
		}
		.stats-container {
			padding: 10px 0px;
			gap: 20px;
		}

		h1 {
			font-size: 44px;
		}
		p {
			font-size: 18px;
			line-height: 24px;
		}
	}

	@media (max-width: 1100px) {
		.header-content {
			width: 57%;
			padding: 50px 80px 50px 30px;
		}
	}

	@media (max-width: 1024px) {
		.header-content {
			width: 55%;
		}
		.curve {
			width: 300px;
		}
		.avatars img {
			width: 40px;
			height: 40px;
		}
		.stat-text .number,
		.rating-number {
			font-size: 18px;
		}
		.stat-text .label,
		.rating-stars .label {
			font-size: 12px;
		}
		h1 {
			font-size: 44px !important;
			line-height: 50px !important;
		}
		.header-span {
			font-size: 44px !important;
			line-height: 50px !important;
		}
		p {
			font-size: 16px;
			line-height: 22px;
		}
		.btn {
			padding: var(--padding-10) var(--padding-20);
			font-size: var(--font-size-16);
			height: 40px;
		}
	}
	@media (max-width: 768px) {
	}
	@media (max-width: 900px) {
		.header {
			background-image: url('/scam-sensei/header-bg-2.svg');
			aspect-ratio: inherit;
		}

		.header-content {
			padding: 30px 80px 50px 20px;
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			text-align: center;
			justify-content: center;
		}
		.header-image img {
			width: 100%;
			height: auto;
			max-width: 100%;
			object-fit: contain;
		}
		.btn {
			margin: 0;
		}
		p {
			margin-bottom: 20px;
		}
		h1 {
			font-size: 34px !important;
		}
		.header-image {
			display: block;
		}
	}
	@media (max-width: 475px) {
		.header-content {
			padding: 30px 20px 50px 20px;
		}
		.stats-container {
			gap: 10px;
		}
		.label {
			font-size: 10px !important;
		}
		.number,
		.rating-number {
			font-size: 16px !important;
		}
		.stat-item {
			gap: 6px;
		}
	}

	@media (max-width: 375px) {
		.header-content {
			padding: 10px 20px 20px 20px;
		}
		.header h1 {
			font-size: 25px;
			line-height: 25px;
		}
		.header-span {
			font-size: 25px;
			line-height: 25px;
		}
		p {
			font-size: 12px;
			line-height: 12px;
		}
		button {
			margin: 20px 0;
			font-size: 16px;
		}
	}
</style>
