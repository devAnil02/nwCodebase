<script>
  import Wrapper from "./Wrapper.svelte";
</script>

<Wrapper>
<section class="worry">
    <div class="left">
        <h3>Don’t Worry</h3>
        <p>You are not alone. We are here to help you.</p>
        <img src="/location.png" alt="location">  
    </div>
    <div class="right">
       <h4 class="text-center">Take the first step to get
        your money back</h4>
        <form class="d-flex">
        <div class="form-group">
            <input type="text" class="form-control" placeholder="First Name" name="name" required>
        </div>
        <div class="form-group">
            <input type="text" class="form-control" placeholder="Last Name" name="Last" required>
        </div>
        <div class="form-group">
            <input type="email" class="form-control" placeholder="Email Address" NAME="email" required>
        </div>
        <div class="form-group">
            <input type="number" class="form-control" placeholder="+100000 000000" name="number" required>
        </div>
        <div class="form-group">
            <select class="form-control">
                <option value="type1" selected>Choose a Scam Type</option>
                <option value="type2">Phishing</option>
                <option value="type2">Tech Support Scams</option>
                <option value="type2">Online Shopping Scams</option>
            </select>
        </div>
        <div class="form-group">
            <textarea placeholder="Message" name="message" rows="3" class="form-control"></textarea>
        </div>
        <button>Submit Now</button>
        </form>
    </div>
     

</section>
</Wrapper>

<style>
    .worry{
        padding: 3.75rem 0 2.94rem;
        display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 5.44rem;
    }
   h3{
    font-size: var(--font-size-40);
    color: var(--blue-color);
    font-weight: 500;
   }
   p{
    font-size: var(--font-size-20);
    color: #111111;
    font-weight: 500;
    margin-bottom: 4.5rem;
   }
   h4{
    font-size: var(--font-size-34);
    color: var(--dark-color);
    font-weight: 500;
    padding-inline: 13%;
   }
   .right{
    box-shadow: 0px 0px 22px 0px #0864E426;
    padding: 2.69rem 3.56rem;
    border-radius: 0.31rem;
   }
   .form-control {
	border: 0.06rem solid #c1c1c1;
	border-radius: 6.25rem;
	padding: 0.94rem 1.13rem;
	font-size: var(--font-size-16);
	color: #8B8989;
    width: -moz-available;
    width: -webkit-fill-available;
    width: stretch;  
    background-color: #fff;
    font-weight: 300;
}
select, .form-control::placeholder{
	color: #8B8989 !important;
    appearance: none;
}
select {
    background-image: url('/selectarrow.svg');
    background-position: 95%;
    background-repeat: no-repeat;
}
textarea{
	border-radius: 0.63rem !important;
	letter-spacing: -0.06rem;
	font-size:  1.13rem !important;
}
option {
    color: #8B8989;
}
.form-group{
    width:100%;
}
.form-group:first-child, .form-group:nth-child(2){
    width:48%;
}
form{
    justify-content: space-between;
    flex-wrap:wrap ;    
    gap:1.31rem 1.13rem;
    margin-top: 2.94rem;
}
textarea{
    border-radius: 0.63rem !important;
}
button{
    background-color: #0864E4;
    color: var(--white-color);
    padding: 0.69rem 1.87rem;
    font-size: var(--font-size-16);
    font-weight: 600;
    border-radius: 6.25rem;
    border: none;
    margin-top:0.75rem;
}

@media only screen and (max-width:767px){
    h3 {
	font-size: var(--font-size-26);
	text-align: center;
}
p{
        font-size: var(--font-size-14);
        text-align: center;
        margin-bottom: 1.06rem;
}
.worry {
	padding: 2.19rem  1.38rem;
	grid-template-columns: 1fr;
	gap: 2.13rem;
    .left{
        img{
            width:100%;
        }
    }
}
.right{
	padding: 1.44rem 1.19rem;
	border-radius: 1.94rem;
}
form {
	gap: 0.71rem 0.50rem;
	margin-top:  1.26rem;
}
.form-control {
	padding: 0.44rem 0.81rem;
	font-size: 0.63rem;
}
textarea{
	letter-spacing: 0;
	font-size: 0.63rem !important;
}
button {
	padding: 0.33rem 1.13rem;
	font-size: var(--font-size-10);
	margin-top: 0.91rem;
}
h4 {
	font-size: var(--font-size-20);
	padding-inline: 4%;
}
}
</style>