<script>
	import CommonForm from './CommonForm.svelte';
	import Wrapper from './Wrapper.svelte';
</script>

<Wrapper>
	<section class="contact">
		<img src="/Uncammed-Contact-us.png" alt="contact" class="conatct img" />
		<div class="right">
			<CommonForm />
		</div>
	</section>
</Wrapper>

<style>
	.contact {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 30px;
		padding-block: 4rem;
		.right {
			border: 3px solid #0864e4;
			padding: 0 2rem 2rem;
			border-radius: 3rem;
		}
	}
</style>
