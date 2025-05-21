<script>
	import Wrapper from './Wrapper.svelte';
</script>

<Wrapper>
    <section class="counter">
        <div>
            <h5 class=""><span>experience</span><span>experience</span></h5>
            <h4>15 <span>years</span></h4>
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
        border: 10px solid #112152;        
        background-color: #0864e4;
        width: 226px;
        height: 226px;
        border-radius: 50%;
        position: relative;
        h5{
            color: #fff;
            font-size: 23px;
            position: relative;
        }
        h4{
            height: 116px;
      width: 116px;
      background: #112152;
      border-radius: 50%;
      position: absolute;
      top: 0;
      bottom: 0;
      margin: auto;
      left: 0;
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
                font-size: 1.5rem;
                text-transform: uppercase;
            }
        }
    }
}


</style>