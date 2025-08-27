<script>
	import CommonForm from './CommonForm.svelte';
	import Wrapper from './Wrapper.svelte';
	
    export let data;
	const {home,scamTypes} =data
</script>


<Wrapper>
	<section id="contact" class="worry">
		<div class="left">
			<h3>{home.heading}</h3>
			<p>{home.sub_heading}</p>
			<img src="/location.png" alt="location" />
		</div>
		<div class="right">
			<h4 class="text-center">{home.form_heading}</h4>
			<p style="margin-bottom: 0;">{home?.form_sub_heading}</p>
			<CommonForm  scamTypes={scamTypes}/>
		</div>
	</section>
</Wrapper>

<style>
	.worry {
		padding: 4rem 0 2.94rem;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 5.44rem;
	}
	h3 {
		font-size: var(--font-size-40);
		color: var(--blue-color);
		font-weight: 500;
	}
	p {
		font-size: var(--font-size-20);
		color: #111111;
		font-weight: 500;
		margin-bottom: 8rem;
	}
	h4 {
		font-size: var(--font-size-34);
		color: var(--dark-color);
		font-weight: 500;
		padding-inline: 13%;
	}
	.right {
		box-shadow: 0px 0px 22px 0px #0864e426;
		padding: 2.69rem 3.56rem;
		border-radius: 2rem;
		margin-top: 7rem;
	}
	

	@media only screen and (max-width: 767px) {
		h3 {
			font-size: var(--font-size-26);
			text-align: center;
		}
		p {
			font-size: var(--font-size-14);
			text-align: center;
			margin-bottom: 1.06rem;
		}
		.worry {
			padding: 0rem 1.38rem;
			grid-template-columns: 1fr;
			gap: 0rem;
			.left {
				margin-top: -4rem;
				img {
					width: 100%;
				}
			}
		}
		.right {
			padding: 2.25rem 1.19rem;
			border-radius: 1.94rem;
			margin-top: 2rem;
		}
		h4 {
			font-size: var(--font-size-20);
			padding-inline: 4%;
		}
	}

	@media only screen and (min-width: 1024px) and (max-width: 1400px) {
		.right {
			padding: 2rem;
		}
		.worry {
			padding-inline: 1rem !important;
		}
	}
	@media only screen and (min-width:768px) and (max-width: 1024px) {
		.worry {
			.left {
				img {
					width: 100%;
				}
			}
		}
		.right {
			padding: 1rem;
			h4 {
				font-size: var(--font-size-20);
			}
		}
	}
	@media only screen and (min-width: 1024px) and (max-width: 1400px) {
		.worry {
			.left {
				img {
					width: 100%;
				}
			}
		}
		.right {
			padding: 1rem;
			h4 {
				font-size: var(--font-size-26);
			}
		}
	}
</style>
