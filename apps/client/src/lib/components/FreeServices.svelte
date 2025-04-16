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
      min-width: 36.25rem !important;
	  padding: 1.063rem 1.625rem !important;
	  appearance: none;
	  background-image: url('/selectarrow.svg');
    background-position: 95%;
    background-repeat: no-repeat;
    }
	.btn {
		padding: 1.033rem 5.63rem !important;
		margin-left: 5px;
}
.features {
    justify-content: space-evenly;
	gap: 0;
	font-size: var(--font-size-16) !important;
  }
  .free-services {
	padding-block: 2.625rem ;
}
@media only screen and (max-width:767px){
	.free-services{
		padding: 0 1.31rem 1.4rem;
}
h2{
	font-size: var(--font-size-26);
}
h4{
	font-size: var(--font-size-14);
}
form{
	width: 100%;
}
select {
	padding: 1.06rem 1.63rem !important;
  min-width: 100% !important;
  margin-bottom: 0.56rem;
  font-size: var(--font-size-16);
}
button{
  width: 100%;
  padding: 0.94rem 0 !important;
  font-size: var(--font-size-20);
  margin-left: 0px !important;}
}
.features {
	gap: 1rem;
	flex-wrap: wrap;
	text-align: center;
}
.features  img{
  padding-right: 0.63rem;
}


@media only screen and (min-width:768px ) and (max-width:1024px){
	.search-form {
			form{
				display: flex;
				button{
					padding:0 41px !important;
				}
			}
		}
}
</style>