<script lang="ts">
	import { createEventDispatcher } from 'svelte';
    import type {Teacher} from '../index';

    type TeacherFormData = Omit<Teacher, "id">;
	const dispatch = createEventDispatcher<{
		submit: TeacherFormData;
	}>();

	let firstName = $state<string>("");
	let lastName = $state<string>("");
	let subject = $state<string>("");

	function handleSubmit() {
		if (!firstName || !lastName || !subject) {
			alert('Please fill in all fields');
			return;
		}

        const formData: TeacherFormData = {
            firstName,
            lastName,
            subject
        };
		dispatch('submit', formData);

		firstName = '';
		lastName = '';
		subject = '';
	}
</script>

<div class="bg-white shadow-md rounded-lg p-6">
	<h2 class="text-2xl font-bold mb-4 text-gray-800">Add Teacher</h2>
	<form onsubmit={handleSubmit} class="space-y-4">
		<div>
			<label for="firstName" class="block text-sm font-medium text-gray-700">
				First Name
			</label>
			<input
				type="text"
				id="firstName"
				bind:value={firstName}
				class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
				required
			/>
		</div>
		<div>
			<label for="lastName" class="block text-sm font-medium text-gray-700">
				Last Name
			</label>
			<input
				type="text"
				id="lastName"
				bind:value={lastName}
				class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
				required
			/>
		</div>
		<div>
			<label for="subject" class="block text-sm font-medium text-gray-700">Subject</label>
			<input
				type="text"
				id="subject"
				bind:value={subject}
				placeholder="e.g., Mathematics"
				class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
				required
			/>
		</div>
		<button
			type="submit"
			class="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
		>
			Add Teacher
		</button>
	</form>
</div>