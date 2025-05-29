<script>
	export let article;
</script>

<div class="article" key={article.id}>
	<img src={article.image} alt={article.title} width="100%" />
	<div class="article-content">
		<h3><a href={`/blogs/${article.slug}`}>{article.title}</a></h3>
		<p>{article.excerpt}</p>
		<span>Published: {article.date} {article.duration}</span>
	</div>
</div>

<style>
	.article {
		overflow: hidden;
		border: 1px solid #dadada;
		border-radius: 2rem;
			max-width: 400px;
		.article-content {
			padding: 1rem 2rem;
			h3 {
				font-size: var(--font-size-22);
			}
			p {
				margin-block: 1rem;
			}
			span {
				color: #385173;
				font-size: var(--font-size-14);
			}
		}
		&:hover a {
			color: var(--blue-color);
		}
	}

	/* Tablet sizes */
	@media (max-width: 992px) {
		.article {
			.article-content {
				padding: 1rem 1.5rem;
				h3 {
					font-size: calc(var(--font-size-22) * 0.9);
				}
			}
		}
	}

	/* Small tablet sizes */
	@media (max-width: 768px) {
		.article {
			.article-content {
				padding: 0.75rem 1.25rem;
				h3 {
					font-size: calc(var(--font-size-22) * 0.85);
				}
				p {
					margin-block: 0.75rem;
				}
			}
		}
	}

	/* Mobile sizes */
	@media (max-width: 600px) {
		.article {
			border-radius: 1rem;
			.article-content {
				padding: 0.5rem 1rem;
				h3 {
					font-size: calc(var(--font-size-22) * 0.8);
				}
				p {
					margin-block: 0.5rem;
					font-size: calc(var(--font-size-14) * 1.1);
				}
				span {
					font-size: calc(var(--font-size-14) * 0.9);
				}
			}
		}
	}

	/* Small mobile sizes */
	@media (max-width: 400px) {
		.article {
			.article-content {
				padding: 0.5rem;
				h3 {
					font-size: calc(var(--font-size-22) * 0.75);
				}
                p{
                    font-size: calc(var(--font-size-12));
                }
			}
		}
	}
</style>
