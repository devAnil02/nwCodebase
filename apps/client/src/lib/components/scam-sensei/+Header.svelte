<script>
	import Faq from '$lib/components/FAQ.svelte';
	import '$lib/styles/home.css';
</script>

<section class="header">
	<div class="header-content container">
		<div class="header-content-left">
			<button id="p-btn" class="btn">AI Scam Protection Training</button>
		<h1>
			Stop Scammers Before They Strike Your <span class="header-span">Family</span>
		</h1>
	

		<p>
			Simple daily training that builds real-world protection for seniors and teens
		</p>
		<div class="p-button">
			<button onclick={() => {
				window.location.href = '#subscription';
			}} class="main-btn btn-lg btn-secondary btn ">
				<span class="button-text">Protect My Family Now - Get Started</span>
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<g clip-path="url(#clip0_5190_13745)">
					<path d="M16.172 11L10.808 5.63598L12.222 4.22198L20 12L12.222 19.778L10.808 18.364L16.172 13H4V11H16.172Z" fill="white"/>
					</g>
					<defs>
					<clipPath id="clip0_5190_13745">
					<rect width="24" height="24" fill="white"/>
					</clipPath>
					</defs>
					</svg>
					
		
			</button>
		</div>
		<div class="stats-container">
			<div class="stat-item">
				<div class="avatars">
					<img src="/images/user-1.png" alt="User 1" />
					<img src="/images/user-2.png" alt="User 2" />
					<img src="/images/user-3.png" alt="User 3" />
				</div>
				<div id="customers" class="stat-text">
					
					<div class="label">
						<div class="label-text"><svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
							<g clip-path="url(#clip0_5185_11923)">
							<path d="M10.5 19.25C5.66738 19.25 1.75 15.3326 1.75 10.5C1.75 5.66738 5.66738 1.75 10.5 1.75C15.3326 1.75 19.25 5.66738 19.25 10.5C19.25 15.3326 15.3326 19.25 10.5 19.25ZM9.62763 14L15.8139 7.81287L14.5766 6.57562L9.62763 11.5255L7.15225 9.05013L5.915 10.2874L9.62763 14Z" fill="#22CE83"/>
							</g>
							<defs>
							<clipPath id="clip0_5185_11923">
							<rect width="21" height="21" fill="white"/>
							</clipPath>
							</defs>
							</svg>
							<span>Trusted by</span></div>
						<div class="label-number"><span>50,000+ families</span></div>
					</div>
				</div>
			</div>
			<div class="divider"></div>
			<div type="button"  onclick={() => window.open("https://www.bbb.org/us/ca/dublin/profile/cyber-security/unscammed-ai-1116-971596", '_blank')} class="bbb-container">
				<img src="/scam-sensei/bbb.svg" alt="bbb" class="bbb-img">
				<span>BBB Accredited</span>
			</div>
		</div>
		
		</div>
		<div class="header-image">	
			<img src="/images/header-laptop-2.png" alt="" class="header-laptop" />
			<img src="/scam-sensei/h-card-1.svg" alt="" class="h-card-1">
			<img src="/scam-sensei/h-card-2.svg" alt="" class="h-card-3">
			<img src="/scam-sensei/h-card-3.svg" alt="" class="h-card-4">
			<img src="/scam-sensei/h-card-4.svg" alt="" class="h-card-2">

		</div>
		<div class="mob-img">
			<img src="/images/laptop-bg-2.png" alt="">
		</div>
	</div>

</section>

<style>
		@import url('https://fonts.cdnfonts.com/css/satoshi');
	section {
		font-family: 'Satoshi', sans-serif !important;
		scroll-behavior: smooth;
	}	
	.header {
		background-image: url('/scam-sensei/header-bg.svg');
		height: 100%;
		width: 100%;
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
	
	}
	.header-content {
		display: flex;
		align-items: end;
		justify-content: space-between;
		margin: 0 auto;
		height: 100%;
		gap: 4rem;
	}
	.header-content-left {
		display: flex;
		flex-direction: column;
		align-items: start;
		justify-content: start;

	}
	.container {
		max-width: 1200px; /* limits how wide it can stretch */
		margin: 0 auto; /* centers the container */
		padding: 4rem 0; /* adds horizontal spacing */
		width: 100%; /* full width up to max */
	}
	.header h1 {
		font-weight: 700;
		font-style: Bold;
		font-size: 49px;
		color: #102051;

		line-height: 66px;
		letter-spacing: 0%;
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
	
		letter-spacing: 0%;

		font-weight: 700;
		font-style: Bold;
	
		letter-spacing: 0%;
	}
	.main-btn {
    /* Remove margin from button since container handles it now */
    margin: 0;
    /* Keep all other styles the same */
    width: fit-content;
    padding: 10px 20px;
    font-weight: 700;
    font-style: Bold;
    font-size: 16px;
    line-height: 100%;
    letter-spacing: 0%;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow: hidden;
    position: relative;
    transition: all 0.3s ease;
    text-transform: capitalize;
}
	
	.button-text {
		transition: transform 0.3s ease;
	}
	
	.arrow-icon {
	
		filter: brightness(0) invert(1); /* Make arrow white */
	}
	

	
	.stats-container {
		display: flex;
		align-items: center;

		padding: 20px 0px;
		border-radius: 12px;
		font-family: sans-serif;
		gap: 10px;
	}

	.stat-item {
		display: flex;
		align-items: center;

		gap: 12px;
	}

	.avatars {
		display: flex;
	}

	.avatars img {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		border: 3px solid #d8ebfe;
		margin-left: -10px;
	}

	.avatars img:first-child {
		margin-left: 0;
	}
	 .label{
		display: flex;
		flex-direction: column;
		
		
	 }	
	 .label-text{
		display: flex;
		align-items: center;
		gap: 4px;
	 }
	.label-number{
		font-weight: 700;
		font-size: 18px;
		color: #102051;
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
/* 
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
	} */

	.divider {
		height: 40px;
		width: 1px;
		background: #adaaaa;
	}
	.bbb-container{
		display: flex;
		align-items: center;
		gap: 10px;
		font-weight: 500;
		font-size: 18px;
		color: #1E1D27;
		line-height: 100%;
		letter-spacing: 0%;
		cursor: pointer;
		
	}
	.bbb-img {
		height: 35px;

	
	}
	.header-image {
		position: relative;
	}
	.h-card-1{
		position: absolute;
		top: -7%;
		left: 0%;
		width: 230px;
		height: 80px;
	}
	.h-card-2{
		position: absolute;
		top: 4%;
		right: 0%;
		width: 230px;
		height: 80px;
	}
	.h-card-3{
		position: absolute;
		bottom: 27%;
		left: -9%;
	
		width: 230px;
		height: 80px;
	}
	.h-card-4{
		position: absolute;
		bottom: 3%;
		right: 3%;
	
		width: 230px;
		height: 80px;
	}

	.mob-img{
		display: none;
	}

	@media (max-width: 1500px) {
		/* .header-content {
			width: 52%;
		} */
	
	}
	@media (max-width: 1400px) {
		/* .header-content {
			padding: 30px 80px 50px 80px;
			width: 55%;
		} */
	}
	@media (max-width: 1250px) {
		/* .header-content {
			width: 55%;
		} */
		.header h1 {
			font-size: 58px;
			color: #102051;

			line-height: 65px;
		}
	
		button {
			margin: 28px 0 32px 0;
		}
		.container {
		max-width: 1200px; /* limits how wide it can stretch */
		margin: 0 auto; /* centers the container */
		padding: 4rem 2rem; /* adds horizontal spacing */
		width: 100%; /* full width up to max */
	}
	}
	@media (max-width: 1200px) {

		 .header-content {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 8rem;
			
		
		} 
		.header-content-left {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		width: 80%;
		
	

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
		/* .header-content {
			width: 57%;
			padding: 0px 80px 50px 30px;
		} */
	}

	@media (max-width: 1024px) {
		/* .header-content {
			width: 55%;
		} */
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
		.header-laptop {
			width: 100%;
		}
		.header-image{
			display: none;
		}
		.mob-img{
			display: block !important;
			width: 100%;
			height: 100%;
			margin-top: -100px;
		}
		.mob-img img{
			width: 120%;
			height: 100%;
			margin-left: -10%;
		}
	

	}
	@media (max-width: 600px) {
		.stats-container {
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 20px;
		}
		.divider {
			display: none;
		}
		
	}
	@media (max-width: 900px) {
		.header {
			background-image: url('/scam-sensei/header-bg-2.svg');
			aspect-ratio: inherit;
		}
/* 
		.header-content {
			padding: 30px 80px 50px 20px;
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			text-align: center;
			justify-content: center;
		} */
		
		.header-content-left {
			width: 100%;
		}
		.btn {
			margin: 0;
		}
		p {
			margin-bottom: 20px;
		}
		h1 {
			font-size: 30px !important;
			line-height: 35px !important;
		}
		/* .header-image {
			display: block;
		} */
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
		.main-btn{
			font-size: 13px !important;
		}
	}

	@media (max-width: 375px) {
		.header-content {
			padding: 40px 20px 20px 20px;
		}
		.header h1 {
			font-size: 25px;
			line-height: 25px;
		}
		
		p {
			font-size: 13px;
			line-height: 12px;
		}
		button {
			margin: 20px 0;
			font-size: 16px;
		}
	}


	#p-btn {
		margin: 0 0 20px 0;
		width: fit-content;
		background-color: rgba(255, 255, 255, 1);
		border: 1px solid rgba(39, 102, 220, 0.2);
		color: var(--blue-color);
		font-weight: 500;
		font-size: 18px;
	}
	p {
		width: 80%;
	}
	.p-button {
    display: inline-flex; /* Change from flex to inline-flex */
    align-items: center;
    justify-content: center;
    background: rgba(195, 209, 255, 0.2);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 999px;
    box-shadow: 0px 30px 60px 0px rgba(59, 130, 246, 0.15);
    
    /* Add these to make it fit the button tightly */
    padding: 8px; /* Small padding to create border effect */
    width: fit-content; /* Make it only as wide as the button */
  
}

</style>
