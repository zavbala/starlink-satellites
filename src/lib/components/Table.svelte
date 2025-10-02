<script lang="ts">
	let query = $state('');
	// let sortBy = $state('name');

	let { data } = $props();

	let filtered = $derived.by(() => {
		if (!query) return data;

		return {
			...data,
			satellites: data.satellites.filter((sat) =>
				sat.spaceTrack['OBJECT_NAME'].toLowerCase().includes(query.toLowerCase())
			)
		};
	});
</script>

<div class="flex flex-col space-y-3 rounded-lg bg-black text-white md:w-xl md:max-w-xl">
	<div class="flex flex-wrap items-center justify-between gap-2">
		<input
			type="text"
			bind:value={query}
			placeholder="Search by name"
			class="rounded border border-[#1d1d1d] px-3 py-2 text-sm placeholder:text-gray-500 placeholder:italic focus:outline-none"
		/>

		<!-- <div class="flex items-center space-x-2">
			<span class="mr-1 text-xs text-white">Sort By:</span>
			<select
				class="appearance-none rounded border border-[#1d1d1d] bg-black px-3 py-2 text-sm focus:outline-none"
			>
				<option>Name</option>
				<option>Distance</option>
				<option>Velocity</option>
			</select>
		</div> -->
	</div>

	<div class="w-full overflow-hidden rounded border border-[#1e1e1e]">
		<table class="w-full table-auto border-collapse text-left text-sm">
			<thead class="sticky top-0 bg-[#121212]">
				<tr>
					<th class="px-3 py-2">Satellite Name</th>
					<th class="px-3 py-2">Latitude</th>
					<th class="px-3 py-2">Longitude</th>
					<th class="hidden px-3 py-2 lg:table-cell">Velocity (km/h)</th>
				</tr>
			</thead>
		</table>

		<div class="max-h-96 overflow-y-auto">
			<table class="w-full table-auto border-collapse text-left text-sm">
				<tbody>
					{#each filtered.satellites as sat, index (sat.id)}
						<tr class="border-t border-[#1e1e1e] hover:bg-[#1a1a1a]">
							<td class="px-3 py-2">{sat.spaceTrack['OBJECT_NAME']}</td>
							<td class="px-3 py-2">{sat.latitude.toFixed(2)}</td>
							<td class="px-3 py-2">{sat.longitude.toFixed(2)}</td>
							<td class="hidden px-3 py-2 lg:table-cell">{(sat.velocity_kms * 3.6).toFixed(2)}</td>
						</tr>
					{/each}

					{#if filtered.satellites.length === 0}
						<tr>
							<td class="px-3 py-2 text-center" colspan="4">No satellites found.</td>
						</tr>
					{/if}
				</tbody>
			</table>
		</div>

		<div class="flex items-center justify-between border-t border-[#1e1e1e] p-2">
			<p class="text-xs text-white">
				Showing {(data.satellites.length as number).toLocaleString()} satellites
			</p>

			{#if Boolean(query)}
				<button
					type="button"
					onclick={() => (query = '')}
					class="mt-1 text-xs text-blue-500 hover:underline"
				>
					Clear Search
				</button>
			{/if}
		</div>
	</div>
</div>
