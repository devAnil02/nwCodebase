import { writable } from 'svelte/store';

// Initial state
const initialState = {
    showModal: false,
    modalKey: 0,
    formData: {
        first_name: '',
        last_name: '',
        email: '',
        phone_no: '',
        scam_type: '',
        scammer_name: '',
        website: '',
        contact_method: '',
        // currencyType: '',
        amount_lost: '',
        wallet_address: '',
        details: '',
        evidence: null,
        agreeTerms: false
    },
    errors: {},
    isSubmitting: false,
    submitSuccess: false
};

function createModalStore() {
    const { subscribe, set, update } = writable(initialState);

    return {
        subscribe,
        toggleModal: () => update(state => {
            const showModal = !state.showModal;
            let newState = {
                ...state,
                showModal,
                modalKey: state.modalKey + 1
            };
            
            if (!showModal) {
                // Reset form when closing
                newState = {
                    ...newState,
                    formData: initialState.formData,
                    errors: {},
                    submitSuccess: false,
                    isSubmitting: false
                };
            }
            return newState;
        }),
        updateFormData: (field, value) => update(state => ({
            ...state,
            formData: {
                ...state.formData,
                [field]: value
            }
        })),
        setErrors: (errors) => update(state => ({
            ...state,
            errors
        })),
        setSubmitting: (isSubmitting) => update(state => ({
            ...state,
            isSubmitting
        })),
        setSubmitSuccess: (success) => update(state => ({
            ...state,
            submitSuccess: success
        })),
        reset: () => set(initialState)
    };
}

export const modalStore = createModalStore();