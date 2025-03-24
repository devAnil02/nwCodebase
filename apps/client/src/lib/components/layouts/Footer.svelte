<script>
	import Wrapper from '../Wrapper.svelte';
</script>

<footer>
	<Wrapper>
		<section class="top">
			<img src="logo.svg" alt="Unscammed" />

			<small>
				Unscammed is a platform that helps you to avoid scams and frauds. We provide you with the
				latest information on scams and frauds, and how to avoid them. We also provide you with
				tools to help you protect yourself from scams and frauds.
			</small>
		</section>

		<div class="middle">
			<section class="contact-details">
				<h4>Email ID</h4>
				<p>support@unscammed.com</p>
				<h4>Phone No.</h4>
				<p>+1-800-UNSCAMMED</p>
				<div class="social-icons">
					<img src="fb.svg" alt="Facebook" />
					<img src="insta.svg" alt="Instagram" />
					<img src="tiktok.svg" alt="TikTok" />
				</div>
			</section>

			<!-- <section class="links flex justify-between"> -->
			<div class="footer-links">
				<h4>Company</h4>
				<ul>
					<li><a href="/">Home</a></li>
					<li><a href="/resources">Resource</a></li>
					<li><a href="/why">Why Unscammed</a></li>
				</ul>
			</div>
			<div class="footer-links">
				<h4>Terms & Conditions</h4>
				<ul>
					<li><a href="/terms">Terms of Use</a></li>
					<li><a href="/member">Membership Terms</a></li>
					<li><a href="/privacy">Privacy Policy</a></li>
				</ul>
			</div>
			<div class="footer-links">
				<h4>Quick Links</h4>
				<ul>
					<li><a href="/faq">FAQs</a></li>
					<li><a href="/pricing">Pricing</a></li>
					<li><a href="/contact">Contact us</a></li>
				</ul>
			</div>
			<!-- </section> -->
		</div>
	</Wrapper>
	<small class="bottom-para">@2025 unscammed. All right reserved</small>
</footer>

<style>
	@media only screen and (max-width: 767px) {
		.top {
			img {
				max-width: 215px;
				margin: 0 auto;
			}
			small {
				font-size: 14px;
				text-align: center;
			}
		}
		h4{
			font-size: var(--font-size-18);
		}
		.contact-details {
			min-width: 100%;
			p{
				font-size: var(--font-size-16);
			}
		}
		.footer-links{
			min-width: 50%;
		}
		li {
        font-size: var(--font-size-16);
        font-weight: 400;
      }

	}
</style>
