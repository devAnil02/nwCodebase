<script>
	import Wrapper from './Wrapper.svelte';
</script>

<section class="free-services">
	<Wrapper>
		<h2 class="title">Get benefits of our Free services</h2>
		<h4 class="para">Helping Scam Victims Get Justice & Their Money Back</h4>

		<div class="search-form flex justify-center">
			<form>
				<select class="">
					<option>Choose a scam type</option>
				</select>
				<button class="btn"> Submit </button>
			</form>
		</div>

		<div class="features">
			<div>
				<img src="check.svg" alt="No Credit Card Required" />No Credit Card Required
			</div>

			<div>
				<img src="check.svg" alt="Scam assessment & case evaluation" />Scam assessment & case
				evaluation
			</div>
			<div>
				<img
					src="check.svg"
					alt="Guidance on reporting to authorities (FBI,
FTC, banks, etc.)"
				/>Guidance on reporting to authorities (FBI, FTC, banks, etc.)
			</div>
		</div>
	</Wrapper>
</section>

<style>
	select {
		appearance: none;
		-webkit-appearance: none;
		-moz-appearance: none;
		background-image: url('/selectarrow.svg');
		background-repeat: no-repeat;
		background-position: right 20px center;

		min-width: 36.25rem !important;
		padding: 1.063rem 1.625rem !important;
	}
	.btn {
		padding: 0.938rem 5.625rem !important;
	}
	.features {
		justify-content: space-evenly;
		gap: 0;
	}
	.free-services {
		padding-block: 2.625rem;
	}
</style>
