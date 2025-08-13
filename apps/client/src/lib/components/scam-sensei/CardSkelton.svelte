<section class="card-section skeleton">
	<div class="skeleton-title"></div>
	<div class="skeleton-subtitle"></div>

	<div class="number">
		<div class="skeleton-price-line"></div>
		<div class="skeleton-price"></div>
	</div>

	<div class="skeleton-billing"></div>

	<div class="skeleton-button"></div>

</section>

<style>
	.card-section {
		width: 100%;
		padding: 40px 0 30px 0;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		border-radius: 20px 20px 0px 20px;
		border-right: 8px solid rgba(104, 225, 253, 1);
		position: relative;
	}

	.skeleton {
		animation: pulse 1.5s infinite ease-in-out;
	}

	.skeleton-title {
		width: 140px;
		height: 20px;
		background: #e0e0e0;
		border-radius: 4px;
		margin: 10px 0 6px 0;
	}

	.skeleton-subtitle {
		width: 110px;
		height: 14px;
		background: #e0e0e0;
		border-radius: 4px;
		margin-bottom: 20px;
	}

	.number {
		width: 130px;
		height: 130px;
		background-color: #ffffff;
		border-radius: 50%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		box-shadow: 0px 30px 60px 0px rgba(104, 225, 253, 0.25);
		margin-bottom: 35px;
	}

	.skeleton-price-line {
		width: 50px;
		height: 8px;
		background: #e0e0e0;
		border-radius: 4px;
		margin-bottom: 6px;
	}

	.skeleton-price {
		width: 80px;
		height: 20px;
		background: #e0e0e0;
		border-radius: 4px;
	}

	.skeleton-billing {
		width: 100px;
		height: 14px;
		background: #e0e0e0;
		border-radius: 4px;
		margin-bottom: 10px;
	}

	.skeleton-button {
		width: 120px;
		height: 40px;
		background: #e0e0e0;
		border-radius: 20px;
		margin-top: 15px;
	}

	.skeleton-badge {
		width: 60px;
		height: 20px;
		background: #e0e0e0;
		border-radius: 16px;
		position: absolute;
		bottom: 36%;
		right: 50%;
		transform: translate(50%, -50%);
	}

	@keyframes pulse {
		0% {
			background-color: #e0e0e0;
		}
		50% {
			background-color: #f0f0f0;
		}
		100% {
			background-color: #e0e0e0;
		}
	}
</style>
