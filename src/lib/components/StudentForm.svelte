<script lang="ts">
    import { createEventDispatcher } from "svelte";
    import type {Student} from '../index';

    type StudentFormData = Omit<Student, "id">;
    const dispatch = createEventDispatcher<{
        submit: StudentFormData;
    }>();

    let firstName = $state<string>("");
    let lastName = $state<string>("");
    let age = $state<number>(0);
    let classValue = $state<string>("");

    function handleSubmit() {
        if (!firstName || !lastName || !age || !classValue) {
            alert("Please fill in all fields");
            return;
        }
        const ageNumber = Number(age);
        if (isNaN(ageNumber)) {
            alert("Please enter a valid age");
            return;
        }
        const formData: StudentFormData = {
            firstName,
            lastName,
            age: ageNumber,
            class: classValue,
        };
        dispatch("submit", formData);
        firstName = "";
        lastName = "";
        age = 0;
        classValue = "";
    }
</script>

<div class="bg-white shadow-md rounded-lg p-6">
    <h2 class="text-2xl font-bold mb-4 text-gray-800">Add Student</h2>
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
            <label for="age" class="block text-sm font-medium text-gray-700">Age</label>
            <input
                type="number"
                id="age"
                bind:value={age}
                min="1"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                required
            />
        </div>
        <div>
            <label for="class" class="block text-sm font-medium text-gray-700">Class</label>
            <input
                type="text"
                id="class"
                bind:value={classValue}
                placeholder="e.g., 3A"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                required
            />
        </div>
        <button
            type="submit"
            class="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
            Add Student
        </button>
    </form>
</div>