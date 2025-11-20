<script lang="ts">
	import type { Student } from '../types/index';

	export let students: Student[] = [];
</script>

<div class="overflow-x-auto">
	<table class="min-w-full divide-y divide-gray-200">
		<thead class="bg-gray-50">
			<tr>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					First Name
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Last Name
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Age
				</th>
				<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
					Class
				</th>
			</tr>
		</thead>
		<tbody class="bg-white divide-y divide-gray-200">
			{#each students as student}
				<tr>
					<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
						{student.firstName}
					</td>
					<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
						{student.lastName}
					</td>
					<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
						{student.age}
					</td>
					<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
						{student.class}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>