<script>
	import Wrapper from './Wrapper.svelte';
  // const badge = [
  //   {
  //     id : '1',
  //     digit : 15,
  //     text : YEARS
  //   },
  //   {
  //     id : '2',
  //     digit : 15,
  //     text : YEARS
  //   },
  //   {
  //     id : '3',
  //     digit : 1,
  //     text : world
  //   },
  //   {
  //     id : '4',
  //     digit : 1,
  //     text : world
  //   }
  // ]
</script>

<Wrapper>
    <section class="counter">
      <!-- {#each badge as badges}
      <div>
        <img src="badge1.svg" alt="badge">
        <h4>{badges.digit} <span>{badges.text}</span></h4>
      </div>
      {/each} -->
        <div>
           <img src="badge1.svg" alt="badge">
            <h4>15 <span>years</span></h4>
        </div>
        <div>
            <img src="badge1.svg" alt="badge">
             <h4>15 <span>years</span></h4>
         </div>
         <div>
            <img src="badge2.svg" alt="badge">
             <h4><span>world's</span>#1 </h4>
         </div>
         <div>
            <img src="badge2.svg" alt="badge">
            <h4><span>world's</span>#1 </h4>
         </div>
    </section>
</Wrapper>

<style>
.counter{
    display: grid;
    grid-template-columns: repeat(4,1fr);
    gap:4.38rem;
    width:85%;
    margin: 0 auto;
    padding-block: 3rem;
    div{
        /* border: 10px solid #112152;        
        background-color: #0864e4; */
        width: 226px;
        height: 226px;
        /* border-radius: 50%; */
        position: relative;

        h4{
           position: absolute;
      height: 128px;
      width: 128px;
      background: #102051;
      border-radius: 50%;
      top: 1px;
      bottom: 0;
      margin: auto;
      left: 1px;
      right: 0;
      font-size: 50px;
      line-height: .7;
      text-align: center;
      font-weight: 700;
      color: #fff;
      text-align: center;
      display: flex;
      align-items: center;
      flex-direction: column;
      justify-content: center;
      gap: 15px;
            span{
                font-size: 1.2rem;
                text-transform: uppercase;
            }
        }
    }
}
@media only screen and (min-width:1100px) and (max-width:1300px){
    .counter{
  gap: 2rem;
  div{
    width: 200px;
    height: 200px;
    h4{
      height: 128px;
      width: 128px;
      top: 27px;
      left: 28px;
    }
  }
    }
}

@media only screen and (min-width:900px) and (max-width:1099px){
    .counter{
  gap: 2rem;
  div{
    width: 170px;
    height: 170px;
    img{
        width:100%;
        height:100%;
        object-fit: contain;
    }
    h4{
        height: 96px;
        width: 97px;
        top: 0;
        left: 0;
        font-size: 1.7rem;
        span{
            font-size: 1rem;
        }
    }
  }
    }
}
@media only screen and (min-width:700px) and (max-width:899px){
    .counter{
  gap: 1rem;
  div{
    width: 140px;
    height: 140px;
    img{
        width:100%;
        height:100%;
        object-fit: contain;
    }
    h4{
        height: 70px;
        width: 70px;
        top: 0;
        left: 0;
        font-size: 1.4rem;
        span{
            font-size: .8rem;
        }
    }
  }
    }
}
@media only screen and  (max-width:767px){
    .counter{
  gap: 1rem;
  grid-template-columns: repeat(2,1fr);
  div{
    
    img{
        width:100%;
        height:100%;
        object-fit: contain;
    }

  }
    }
}
@media only screen and  (max-width:550px){
    .counter{
  gap: 1rem;
  grid-template-columns: repeat(2,1fr);
  div{
    width: 140px;
    height: 140px;
    img{
        width:100%;
        height:100%;
        object-fit: contain;
    }
    h4{
        height: 70px;
        width: 70px;
        top: 0;
        left: 0;
        font-size: 1.4rem;
        span{
            font-size: .8rem;
        }
    }
  }
    }
}
</style>