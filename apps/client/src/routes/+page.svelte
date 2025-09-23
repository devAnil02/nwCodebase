<script>
	import '$lib/styles/home.css';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import Introduction from '$lib/components/Introduction.svelte';
	import DontWorry from '$lib/components/DontWorry.svelte';
	import GrowingThreat from '$lib/components/GrowingThreat.svelte';
	import Faq from '$lib/components/FAQ.svelte';
	import Plans from '$lib/components/Plans.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Articles from '$lib/components/Articles.svelte';
	import TrustOwnCustomer from '$lib/components/TrustOwnCustomer.svelte';
	import Counter from '$lib/components/Counter.svelte';
	import Timeline from '$lib/components/Timeline.svelte';
	import Main from '$lib/components/scam-sensei/+Main.svelte';
	import TestimonialSlider from '$lib/components/TestimonialSlider.svelte';

	export let data;
	const { home, scam_types, phone_no } = data;
</script>

<!-- Hero -->
<Hero hero={home?.hero} />
<!-- <TestimonialSlider data={home.testimonial} /> -->
<!-- counter -->
<Counter stats={home.stats} />
<!-- Timeline -->
<Timeline data={home.timeline} />
<!-- Introduction -->
<Introduction data={{ ...home.introduction, phone_no }} />
<!-- Plans -->
<Plans data={home.plans} />
<!-- don't worry -->
<DontWorry data={{ home: home.plans.contact_form, scamTypes: scam_types }} />
<!-- growing threat -->
<GrowingThreat data={home.growth} />
<!-- Free Services -->
<FreeServices scamTypes={scam_types} />

<!-- Scam Types -->
<ScamTypes data={home.service_offer} />

<!-- Trust Own Customers -->
<TrustOwnCustomer data={home.testimonial} />

<!-- FAQ -->
<Faq serverData={home.faq} serverFaqs={home.faq.faqs} />
<!-- Articles -->
<Articles data={home.articles} />
