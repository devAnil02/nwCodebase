<script>
	import Wrapper from './Wrapper.svelte';
</script>

<section class="growing">
	<Wrapper>
		<div class="position-relative">
			<img src="growingimg.png" alt="growing bar" />
			<div class="content">
				<div class="left">
					<h3>The Growing Threat of Online Scams</h3>
					<h5>Don’t wait Until You get Scammed. Get Protected now.</h5>
					<div class="scam-btn">
						<button class="btn">Get Protected Now</button>
					</div>
				</div>

				<div class="right">
					<div class="inner">
						<h6>$12.5 billion was lost in 3 years</h6>
						<span>Since 2022, the amount lost to online crime has nearly tripled. (FBI)</span>
					</div>
					<div class="end">
						<div class="inner">
							<h6>Still the reporting is very low</h6>
							<p>
								We are extending our helping hand to you, come and join us in reporting against
								scams, reporting is free
							</p>
						</div>
					</div>
					<div class="inner">
						<h2>20 millions</h2>
						<p>People scammed last 3 years</p>
					</div>
				</div>
			</div>
		</div>
	</Wrapper>
</section>

<style>
	.growing {
		position: relative;
		overflow: hidden;
		background-color: #fafafa80;
		padding-bottom: 5.375rem;
	}
	.left {
		width: 40%;
	}
	.content {
		display: flex;
		flex-wrap: wrap;
		position: absolute;
		width: fit-content;
		top: 74px;
		height: 100%;
		gap: 18%;
	}
	h3 {
		font-size: var(--font-size-40);
		color: var(--blue-color);
		font-weight: 500;
	}
	h5 {
		font-size: var(--font-size-26);
		color: var(--dark-color);
		font-weight: 500;
	}
	.right {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: space-between;
		margin-top: 3.625rem;
		width: 32%;
		position: relative;
	}
	.inner {
		box-shadow: 0.25rem 0.25rem 0.994rem 0 #0864e41a;
		background-color: #dff3ff;
		border-radius: 0.625rem;
		padding: 1rem 2.625rem;
	}
	.inner h6 {
		font-size: var(--font-size-20);
		color: var(--blue-color);
		font-weight: 600;
	}
	h2 {
		font-size: var(--font-size-45);
		color: var(--blue-color);
		font-weight: 700;
		margin-top: -11px;
	}
	.right .end + .inner{
		margin-bottom: 9%;
	}
	.inner span {
		font-size: var(--font-size-14);
		color: var(--black-color);
		font-weight: 500;
	}
	p {
		font-size: var(--font-size-18);
		color: var(--black-color);
		font-weight: 400;
	}
	button {
		background: #0864e4;
		font-size: 24px;
		font-weight: 600;
		padding: 13px 40px;
		margin-top: 87px;
	}
	.end {
		width: 23.063rem;
		position: absolute;
		right: -70%;
		bottom: 28%;
	}
	.end .inner {
		background-color: #fff;
		padding: 0.875rem 2.625rem;
	}
	.end .inner p {
		font-size: var(--font-size-14);
	}

</style>
