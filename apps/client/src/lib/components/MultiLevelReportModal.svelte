<script>
    import { modalStore } from "../../stores/multilevelStoreModel";
    import { onDestroy } from "svelte";
	import { formatDate } from "../../utils";
    
    let modalState;
    let errorMessage = ''; // Add this missing variable
    
    const unSubscribe = modalStore.subscribe((state) => { modalState = state});
    
    const investmentRanges = [
		'Less than $5,000',
		'$5,000 - $10,000',
		'$10,000 - $20,000',
		'$21,000 - $40,000',
		'$40,000 - $80,000',
		'$80,000 - $100,000',
		'$100,000 - $150,000',
		'$150,000 and up'
	];
    
    const transferMethods = [
		'Credit Card/Debit Card',
		'BTC/Crypto',
		'Wire Transfer',
		'Money Gram/Western Union',
		'Cash',
		'Other'
	];
    
    const handleNext = () => {
        errorMessage = ''; // reset error on every click

        // Step 1 validation - Investment range
        if (modalState.currentStep === 1 && !modalState.formData.investment) {
            errorMessage = 'Please select an investment range.';
            return;
        }
        
        // Step 2 validation - Transfer method
        if (modalState.currentStep === 2 && !modalState.formData.transfer_method) {
            errorMessage = 'Please select a transfer method.';
            return;
        }
        
        // Step 3 validation - Case details
        if (modalState.currentStep === 3 && !modalState.formData.case_details?.trim()) {
            errorMessage = 'Please provide case details.';
            return;
        }
        
        // Step 4 validation - Contact information
        if (modalState.currentStep === 4) {
            if (!modalState.formData.first_name?.trim()) {
                errorMessage = 'Please enter your first name.';
                return;
            }
            if (!modalState.formData.last_name?.trim()) {
                errorMessage = 'Please enter your last name.';
                return;
            }
            if (!modalState.formData.email?.trim()) {
                errorMessage = 'Please enter your email address.';
                return;
            }
            if (!modalState.formData.phone?.trim()) {
                errorMessage = 'Please enter your phone number.';
                return;
            }
            return handleSubmit();
        }
        
        modalStore.nextStep();
    };
    
    const handlePrev = () => {
        errorMessage = ''; // Clear error when going back
        modalStore.prevStep();
    }
    
    const handleSubmit = async () => {
        try {
            // Set submitting state
            modalStore.setSubmitting(true);
            
            // Simulate API call (replace with your actual API call)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Your actual API call would go here
            console.log('Form submitted:', modalState.formData);
            
            // Set success state
            modalStore.setSubmitSuccess(true);
            
            // Show thank you message for 2 seconds, then close and reset
            setTimeout(() => {
                modalStore.reset();
                // modalStore.toggleModal();
            }, 2000);
            
        } catch (error) {
            console.error('Submission error:', error);
            errorMessage = 'Failed to submit form. Please try again.';
        } finally {
            modalStore.setSubmitting(false);
        }
    }
    
    const closeModal = () => {
        errorMessage = ''; // Clear error when closing
        modalStore.reset();
    }
    
    onDestroy(() => {
        unSubscribe();
    });
</script>

{#if modalState.showModal}
<div class="modal-overlay">
    <div class="modal-content">
        <div class="heading_contain">
           <h2 class="model_heading">
				{#if modalState.currentStep === 1}
					How much did you invest?
				{:else if modalState.currentStep === 2}
					How did you transfer the money?
				{:else if modalState.currentStep === 3}
					Anything else we should know about?
				{:else if modalState.currentStep === 4}
					How can we reach you?
				{/if}
			</h2>
            <button onclick={closeModal} class="tgl_btn">×</button>
        </div>
        <div class="modal_body">
            {#if modalState.submitSuccess}
                <div class="success_message">
                    <div class="success_icon">✓</div>
                    <h3>Thank You!</h3>
                    <p>Your information has been submitted successfully.</p>
                </div>
            {:else}
                {#if errorMessage}
                    <div class="error-text">
                        {errorMessage}
                    </div>
                {/if}
                {#if modalState.currentStep === 1}
                <div class="first_stage">
                    {#each investmentRanges as range}
                       <label class="custom-radio">
                        <input 
                            type="radio"
                            name="investment"
                            value={range}
                            checked={modalState.formData?.investment === range}
                            onchange={() => modalStore.updateFormData('investment', range)}
                            class="custom-radio-size"
                        />
                        {range}
                       </label>
                    {/each}
                </div>
                
                {:else if modalState.currentStep === 2}
                 <div class="first_stage">
                    {#each transferMethods as method}
						<label>
							<input
								type="radio"    
								name="transfer_method"
								value={method}
								checked={modalState.formData.transfer_method === method}
								onchange={() => modalStore.updateFormData('transfer_method', method)}
                                class="custom-radio-size"
							/>
							{method}
						</label>
					{/each}
                </div>    
                
                {:else if modalState.currentStep === 3}
                <div class="third_stage">
                       <textarea
                        class="text-area"
                        placeholder="Outline Your Case"
                        bind:value={modalState.formData.case_details}
                        oninput={(e) => modalStore.updateFormData('case_details', e.target.value)}
                       ></textarea>
                </div>
                
                {:else if modalState.currentStep === 4}
                   <div class="fourth_stage">
                    <label>
                        <input 
                            type="text"
                            placeholder="First Name"
                            bind:value={modalState.formData.first_name}
                            oninput={(e) => modalStore.updateFormData('first_name', e.target.value)}
                        />
                    </label>
                    <label>
                        <input 
                            type="text"
                            placeholder="Last Name"
                            bind:value={modalState.formData.last_name}
                            oninput={(e) => modalStore.updateFormData('last_name', e.target.value)}
                        />
                    </label>
                    <label>
                        <input 
                            type="email"
                            placeholder="Email"
                            bind:value={modalState.formData.email}
                            oninput={(e) => modalStore.updateFormData('email', e.target.value)}
                        />
                    </label>
                    <label>
                        <input 
                            type="text"
                            placeholder="Phone Number"
                            bind:value={modalState.formData.phone}
                            oninput={(e) => modalStore.updateFormData('phone', e.target.value)}
                        />
                    </label>
                   </div>
                {/if}
                
                <!-- Error message display -->
               
            {/if}
        </div>
        
        {#if !modalState.submitSuccess}
            <div class="modal_footer">
                {#if modalState.currentStep === 1}
                     <button class="btn_black" onclick={closeModal}>Cancel</button>
                {/if}
                {#if modalState.currentStep > 1}
                    <button class="btn_black" onclick={handlePrev}>Step Back</button>
                {/if}
                <button class="btn_blue" onclick={handleNext} disabled={modalState.isSubmitting}>
                    {#if modalState.isSubmitting}
                        <span class="spinner"></span>
                        Submitting...
                    {:else}
                        {modalState.currentStep === 4 ? "Submit" : "Next"}
                    {/if}
                </button>
            </div>
        {/if}
    </div>
</div>
{/if}

<style>
    .modal-overlay{
        position: fixed;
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
        max-width: 600px;
        max-height: 100%;
		height: 100%;
		overflow-y: auto;
        position: relative;
    }
    .heading_contain{
        display: flex;
        justify-content: space-between;
        padding: 1.5rem 1rem;
        background-color: var(--bg-model);
        position: relative;
    }
    .model_heading{
        color: var(--blue-color);
        font-size: 1.375rem;
        font-weight: 500;
    }
    .tgl_btn{
        border: none;
        position: absolute;
        background-color: transparent;
        font-size: 2rem;
        right: 8px;
        top: 0;
        cursor: pointer;
    }
    .modal_footer{
        bottom: 0;
        right: 0;
        padding: 0rem 1.5rem;
        position: absolute;
        width: 100%;
        background-color: var(--bg-model);
        display: flex;
        justify-content: space-between;
    }
    .modal_footer button {
        margin-right: 1rem;
        margin-top: 0.75rem;
        margin-bottom: 0.75rem;
        height: 3.125rem;
        width: 15.6875rem;
        border: none;
        border-radius: 40px;
        font-size: 20px;
        font-weight: 600;
        cursor: pointer;
    }
    .btn_black{
        background-color: #000;
        color: white;
    }
    .btn_black:hover{
        border: 2px solid var(--blue-color);
    }
    .btn_blue{
        background-color: var(--blue-color);
        color: white;
    }
    .btn_blue:hover{
        border: 2px solid black;
    }
    .first_stage{
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-top: 3rem;
        padding: 0.5rem 0;
    }
    .first_stage label{
        padding-left: 2rem;
        font-size: 18px;
        line-height: 2;
        font-weight: 500;
        color: #636363;
        cursor: pointer;
    }
    .third_stage{
        padding: 1.5rem;
    }
    .text-area{
        width: 100%;
        height: 70vh;    
        background-color: var(--bg-model);
        border: 0.5px solid #636363;
        padding: 1rem;
        resize: vertical;
    }
    .text-area:focus{
        border: 2px solid #1a73e8;
        outline: none;
    }
    .text-area::placeholder {
        font-size: 1rem; 
        font-weight: 400;
        color: #999; 
    }
    .fourth_stage{
        padding: 1.5rem;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .fourth_stage input{
        padding: 1.25rem;
        margin-top: 1rem;
        width: 100%;
        border: none;
        background-color: var(--bg-model);
        border-radius: 8px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }
    .fourth_stage input:focus{
        border: 1px solid #1a73e8;
        outline: none;
         box-shadow: 0 0 6px rgba(26, 115, 232, 0.5); 
    }
    .fourth_stage input::placeholder{
        font-size: 1rem;
    }
    .error-text {
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 1rem;
        padding: 0.5rem 1.5rem;
        background-color: #f8d7da;
        border: 1px solid #f5c6cb;
        border-radius: 4px;
        margin-left: 1.5rem;
        margin-right: 1.5rem;
    }
    .custom-radio-size {
        transform: scale(1.5);
        margin-right: 0.5rem;
        cursor: pointer;
    }
    
    .success_message {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 4rem 2rem;
        text-align: center;
        height: 60vh;
    }
    
    .success_icon {
        width: 80px;
        height: 80px;
        background-color: #28a745;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2.5rem;
        color: white;
        margin-bottom: 1.5rem;
        animation: successPulse 0.6s ease-out;
    }
    
    .success_message h3 {
        color: var(--blue-color);
        font-size: 1.8rem;
        margin-bottom: 1rem;
        font-weight: 600;
    }
    
    .success_message p {
        color: #636363;
        font-size: 1.1rem;
        line-height: 1.5;
    }
    
    @keyframes successPulse {
        0% { transform: scale(0.8); opacity: 0.5; }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); opacity: 1; }
    }
    
    .spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid #ffffff;
        border-radius: 50%;
        border-top-color: transparent;
        animation: spin 1s ease-in-out infinite;
        margin-right: 8px;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .btn_blue:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
    @media only screen and (max-width: 767px) {
        .first_stage{
            gap: 0.75rem;
            margin-top: 1rem;
        }
        .text-area{
            width: 100%;
            height:55vh;   
        }
        .modal_footer button{
             font-size: 16px;
            font-weight: 500;
            border-radius: 30px;
        }
    }
</style>