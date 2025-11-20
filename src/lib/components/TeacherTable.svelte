<script lang="ts">
	import type { Teacher } from '../types/index';

	export let teachers: Teacher[] = [];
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
					Subject
				</th>
			</tr>
		</thead>
		<tbody class="bg-white divide-y divide-gray-200">
			{#each teachers as teacher}
				<tr>
					<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
						{teacher.firstName}
					</td>
					<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
						{teacher.lastName}
					</td>
					<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
						{teacher.subject}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>