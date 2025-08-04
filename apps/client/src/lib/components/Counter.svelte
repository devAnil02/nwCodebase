<script>
	import Wrapper from './Wrapper.svelte';
	export let stats;
</script>

<Wrapper className="p-none">
	<section class="counter">
		{#each stats as stat}
			<div>
				<img src={stat.icon} alt="badge" />
				<h4>{stat.count} <span>{stat.text}</span></h4>
			</div>
		{/each}
	</section>
</Wrapper>

<style>
	.counter {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 4.38rem;
		width: 85%;
		margin: 0 auto;
		padding-block: 2rem;
		div {
			/* border: 10px solid #112152;        
        background-color: #0864e4; */
			width: 226px;
			height: 226px;
			/* border-radius: 50%; */
			position: relative;

			h4 {
				position: absolute;
				height: 128px;
				width: 128px;
				background: #102051;
				border-radius: 50%;
				top: 1px;
				bottom: 0;
				margin: auto;
				left: 1px;
				right: 0;
				font-size: 50px;
				line-height: 0.7;
				text-align: center;
				font-weight: 700;
				color: #fff;
				text-align: center;
				display: flex;
				align-items: center;
				flex-direction: column;
				justify-content: center;
				gap: 15px;
				span {
					font-size: 1.2rem;
					text-transform: uppercase;
				}
			}
		}
	}
	@media only screen and (min-width: 1100px) and (max-width: 1300px) {
		.counter {
			/* display: flex;
			justify-content: space-between;
			align-items: center; */
			gap: 2rem;
			width: 100%;
			div {
				width: 200px;
				height: 200px;
				h4 {
					height: 128px;
					width: 128px;
					top: 27px;
					left: 28px;
				}
			}
		}
	}

	@media only screen and (min-width: 900px) and (max-width: 1099px) {
		.counter {
			/* display: flex;
			justify-content: space-between;
			align-items: center; */
			/* width:100% !important;
			gap: 2rem; */
			gap:2rem;
			div {
				width: 170px;
				height: 170px;
				img {
					width: 100%;
					height: 100%;
					object-fit: contain;
				}
				h4 {
					height: 96px;
					width: 97px;
					top: 0;
					left: 0;
					font-size: 1.7rem;
					span {
						font-size: 1rem;
					}
				}
			}
		}
	}
	@media only screen and (min-width: 700px) and (max-width: 899px) {
		.counter {
			width:100% !important;
			gap: 1rem;
			div {
				width: 140px;
				height: 140px;
				img {
					width: 100%;
					height: 100%;
					object-fit: contain;
				}
				h4 {
					height: 70px;
					width: 70px;
					top: 0;
					left: 0;
					font-size: 1.4rem;
					span {
						font-size: 0.8rem;
					}
				}
			}
		}
		/* .wrapper{
			padding: 0 !important;
		} */
	}
	@media only screen and (max-width: 767px) {
	
		.counter {
			width:100% !important;
			/* display: none; */
			display: grid;
			/* display: flex; */
			overflow-x: auto;
			gap: 1rem;
			padding-bottom: 1rem; /* Space for scroll */
			scroll-snap-type: x mandatory;
			-webkit-overflow-scrolling: touch; /* Smooth scrolling on iOS */

			/* Hide scrollbar */
			scrollbar-width: none; /* Firefox */
			&::-webkit-scrollbar {
				display: none; /* Chrome/Safari */
			}

			div {
				flex: 0 0 auto;
				scroll-snap-align: start;
				width: 140px;
				height: 140px;
				
				img {
					width: 100%;
					height: 100%;
					object-fit: contain;
				}
				h4 {
					height: 70px;
					width: 70px;
					top: 0;
					left: 0;
					font-size: 1.4rem;
					span {
						font-size: 0.8rem;
					}
				
			}
			}
		}
	}
	@media only screen and (max-width: 550px) {
			:global(.p-none){
			padding-inline: 0 !important;
		}
		.counter {
			
			div {
				width: 140px;
				height: 140px;
				img {
					width: 100%;
					height: 100%;
					object-fit: contain;
				}
				h4 {
					height: 70px;
					width: 70px;
					top: 0;
					left: 0;
					font-size: 1.4rem;
					span {
						font-size: 0.8rem;
					}
				}
			}
		}
	}
	@media only screen and (max-width: 650px) {
		:global(.p-none){
			padding-inline: 0 !important;
		}
	}
</style>
