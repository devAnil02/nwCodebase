<script>
    import { modalStore } from "../../stores/multilevelStoreModel";
    import { onDestroy } from "svelte";
    let modalState;
    const unSubscribe = modalStore.subscribe((state) => { modalState = state});

</script>

{#if modalState.showModal}
<div class="modal-overlay">
    <div class="modal-content">
        <div>Multi-level form modal</div>
    </div>
</div>
{/if}
<style>
    .modal-overlay{
        position:fixed;
        width: 100%;
        top: 0;
        bottom: 0;
        right: 0;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: end;
        z-index: 1000;
    }
    .modal-content{
        background-color: white;
        width: 100%;
        max-width: 500px;
        max-height: 100%;
		height: 100%;
		overflow-y: auto;
        position: relative;
    }
</style>