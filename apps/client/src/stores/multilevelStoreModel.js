import { writable } from 'svelte/store';

const initialState = {
	showModal: false,
	currentStep: 1,
	totalSteps: 4,
	formData: {
		transfer_method: '',
		investment: '',
		case_details: '',
		first_name: '',
		last_name: '',
		email: '',
		phone_no: ''
	},
	errors: {},
	isSubmitting: false,
	submitSuccess: false
};

function createModalStore() {
	const { subscribe, update, set } = writable(initialState);

	return {
		subscribe,
		toggleModal: () =>
			update((state) => ({
				...state,
				showModal: !state.showModal
			})),
		nextStep: () =>
			update((state) =>
				state.currentStep < state.totalSteps
					? { ...state, currentStep: state.currentStep + 1 }
					: state
			),
		prevStep: () =>
			update((state) =>
				state.currentStep > 1 ? { ...state, currentStep: state.currentStep - 1 } : state
			),
		updateFormData: (field, value) =>
			update((state) => ({
				...state,
				formData: {
					...state.formData,
					[field]: value
				}
			})),
		setErrors: (errors) => update((state) => ({ ...state, errors })),
		setSubmitting: (val) => update((state) => ({ ...state, isSubmitting: val })),
		setSubmitSuccess: (val) => update((state) => ({ ...state, submitSuccess: val })),
		reset: () => set(initialState)
	};
}

export const modalStore = createModalStore();
