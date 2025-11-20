<script lang="ts">
	import { onMount } from 'svelte';
	import type { Student, Teacher } from '$lib/types';
	import { studentService } from '$lib/services/studentService';
	import { teacherService } from '$lib/services/teacherService';
	import StudentTable from '$lib/components/StudentTable.svelte';
	import TeacherTable from '$lib/components/TeacherTable.svelte';
	import StudentForm from '$lib/components/StudentForm.svelte';
	import TeacherForm from '$lib/components/TeacherForm.svelte';

	let students: Student[] = [];
	let teachers: Teacher[] = [];

	onMount(() => {
		loadData();
	});

	function loadData() {
		students = studentService.getAll();
		teachers = teacherService.getAll();
	}

	function handleStudentSubmit(event: CustomEvent) {
		studentService.add(event.detail);
		loadData();
	}

	function handleTeacherSubmit(event: CustomEvent) {
		teacherService.add(event.detail);
		loadData();
	}
</script>

<div class="container mx-auto px-4 py-8">
	<header class="mb-8">
		<h1 class="text-4xl font-bold text-gray-900 mb-2">School Registry</h1>
		<p class="text-gray-600">Manage students and teachers</p>
	</header>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
		<div>
			<StudentForm on:submit={handleStudentSubmit} />
		</div>
		<div>
			<TeacherForm on:submit={handleTeacherSubmit} />
		</div>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
		<div class="bg-white shadow-md rounded-lg p-6">
			<h2 class="text-2xl font-bold mb-4 text-gray-800">Students</h2>
			<StudentTable {students} />
		</div>
		<div class="bg-white shadow-md rounded-lg p-6">
			<h2 class="text-2xl font-bold mb-4 text-gray-800">Teachers</h2>
			<TeacherTable {teachers} />
		</div>
	</div>
</div>