<script>
	import Wrapper from './Wrapper.svelte';
</script>

<div class="toc_container">
	<Wrapper>
		<section>
			<h1>Trust Own Customers</h1>
			<p>Why Trust Own Customers?</p>
		</section>
	</Wrapper>
</div>

<style>
	.toc_container {
		background-color: #f1f7ff;
		text-align: center;

		section:first-of-type {
			padding: clamp(2rem, 3.5vw, 3rem);

			h1 {
				font-size: clamp(28px, 3.5vw, 36px);
				color: var(--blue-color);
				font-weight: 500;
			}

			p {
				font-size: clamp(16px, 2vw, 18px);
			}
		}
	}

	@media only screen and (max-width:767px){
		h1{
			font-size: var(--font-size-26) !important;
		}
		p{
			font-size: var(--font-size-14);
		}
	}
</style>
