<script>
	import Chevron from '$lib/components/ui/icons/Chevron.svelte';
	import Phone from '$lib/components/ui/icons/Phone.svelte';
</script>

<header>
	<div class="flex justify-between align-center wrapper">
		<img src="logo.svg" alt="Unscammed" />
		<nav>
			<ul class="flex align-center justify-between">
				<li class="font-lg">Home</li>
				<li class="font-lg flex align-end" style="gap: 4px;">
					Resource
					<Chevron size="18" fill="#000" />
				</li>

				<li class="font-lg">About Unscammed</li>
			</ul>
		</nav>
		<div style="gap: 1rem;" class="flex align-center">
			<a
				href="
			tel:+18008672269
			"
				style="gap: 5px;"
				class="flex align-center font-500 font-lg"
			>
				<Phone size="20" />
				+1 -800-UNSCAMY
			</a>
			<button class="btn btn-secondary btn-md font-300"> Report a Scam Now </button>
		</div>
	</div>
</header>
