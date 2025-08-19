<script>
  
    import Header from "$lib/components/scam-sensei/+Header.svelte";
    import NewHeader from "$lib/components/scam-sensei/newHeader.svelte";
    // import Main from "$lib/components/scam-sensei/+Main.svelte";
    import Main from "$lib/components/scam-sensei/+newMain.svelte"
    import '$lib/styles/home.css';


   export let data;

    </script>
    <!-- <Header/> -->
    <NewHeader/>
    <Main data={data} />

    
    
    
    