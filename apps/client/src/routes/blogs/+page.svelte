<script>
import Wrapper from "$lib/components/Wrapper.svelte";
</script>

<section class="banner" role="banner">
    <Wrapper>
        <div >
            <img src="blog-banner.svg" alt="blog banner" width="100%">
            <span>
                <nav aria-label="breadcrumb" class="breadcrumb">
                    <ol>
                        <li><a href="/">Home</a></li>
                        <li>></li>
                        <li  aria-current="page">Blog</li>
                    </ol>
                </nav>
                <h1>Fresh Perspectives<br>
                    for Bright Minds.</h1>
                </span>
        </div>
</Wrapper>

</section>


<style>
    .banner{
        background-color: #F9F9F9;
        padding: clamp(0.6rem, 3vw, 0rem);
        div{
         display: grid;
         grid-template-columns: repeat(2,1fr);
         align-items: center;
         gap:3rem;
         span{
            width: 26rem;
            text-align: center;
         
       
         .breadcrumb {
			text-align: center;
			padding: clamp(0.6rem, 3vw, 0.8rem);
			position: relative;
           

			ol {
				list-style-type: none;
				padding: 0;
				margin: 0;
			}

			li {
				display: inline-block;
				margin-right: 10px;
				color: var(--blue-color);
			}

			li:nth-child(2) {
				vertical-align: middle;
			}
		}
    }
    }
    }
</style>