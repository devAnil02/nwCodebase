<script>
	import Wrapper from './Wrapper.svelte';
	export let data;
</script>

<Wrapper   className="dm-none">
	<section class="timeline">
		<h2>{data?.heading}</h2>
		<h3>{data?.sub_heading}</h3>
		<div class="img-container">
            <video 
            src={data?.banner_image || "./videos/new.mp4"}
            autoplay
            muted
            playsinline
            loop
            preload="auto"
            aria-label={data?.heading || data?.sub_heading}
          >
            <track kind="captions" src="" srclang="en" label="English" default>
            Your browser does not support the video tag.
          </video>
		</div>
		<!-- <div class="img-container">
			<img src={data.banner_image}  alt={data?.heading || data?.sub_heading} />
		</div> -->
	</section>
</Wrapper>

<style>
    .timeline{
        padding: 2rem;
        border-radius: 2rem;
        /* background-color: var(--primary-color); */
        background-color: #013a6d;
        color: white;
        h2{
            margin-left: 1.5rem;
            margin-top: 1.5rem;

            font-weight: 500;
            font-size: 2.5rem;
        }
        h3{
            margin-left: 1.5rem;
            font-weight: 400;
            font-size: 1.25rem;
        }

        .img-container{
            video{
                z-index: 10;
                width: 100%;
                max-height:400px ;
            }
        }


    }
    @media only screen and  (max-width:767px){
        .timeline{
            display: none;
        }}
</style>
