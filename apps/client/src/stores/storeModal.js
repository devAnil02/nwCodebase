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
		// currencyType: '',
		amount_lost: '',
		details: ''
	},
	errors: {},
	isSubmitting: false,
	submitSuccess: false
};

function createModalStore() {
	const { subscribe, set, update } = writable(initialState);

	// Helper function to handle body overflow
	const setBodyOverflow = (hidden) => {
		if (typeof document !== 'undefined') {
			document.body.style.overflow = hidden ? 'hidden' : '';
		}
	};

	return {
		subscribe,
		toggleModal: () =>
			update((state) => {
				const showModal = !state.showModal;
				let newState = {
					...state,
					showModal,
					modalKey: state.modalKey + 1
				};

				// Set body overflow based on modal state
				setBodyOverflow(showModal);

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
		updateFormData: (field, value) =>
			update((state) => ({
				...state,
				formData: {
					...state.formData,
					[field]: value
				}
			})),
		setErrors: (errors) =>
			update((state) => ({
				...state,
				errors
			})),
		setSubmitting: (isSubmitting) =>
			update((state) => ({
				...state,
				isSubmitting
			})),
		setSubmitSuccess: (success) =>
			update((state) => ({
				...state,
				submitSuccess: success
			})),
		reset: () => {
			setBodyOverflow(false);
			set(initialState);
		}
	};
}

export const modalStore = createModalStore();
