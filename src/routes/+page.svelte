<script lang="ts">
	import Globe from '$lib/components/Globe.svelte';
	import type { PageProps } from './$types';
	import Clock from '$lib/components/Clock.svelte';
	import Table from '$lib/components/Table.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Starlink Satellites Tracker</title>
</svelte:head>

<header class="flex items-center justify-between bg-black p-4 text-white">
	<div class="flex items-center space-x-2">
		<svg
			width="24"
			height="24"
			fill="none"
			stroke-width="2"
			viewBox="0 0 24 24"
			stroke="currentColor"
			stroke-linecap="round"
			stroke-linejoin="round"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path d="M4 10a7.31 7.31 0 0 0 10 10Z" />
			<path d="m9 15 3-3" />
			<path d="M17 13a6 6 0 0 0-6-6" />
			<path d="M21 13A10 10 0 0 0 11 3" />
		</svg>

		<h1 class="font-mono text-sm font-bold uppercase">Starlink Satellites</h1>
	</div>

	<ul class="flex items-center space-x-4">
		<li>
			<Clock />
		</li>

		<li>
			<a
				target="_blank"
				rel="noopener noreferrer"
				class="text-sm text-white hover:underline"
				href="https://github.com/zavbala/starlink-satellites"
			>
				GITHUB
			</a>
		</li>
	</ul>
</header>

<main class="grid min-h-screen place-content-center place-items-center bg-black">
	<Globe
		markers={data.satellites.slice(0, 2500).map((sat) => ({
			location: [sat.latitude, sat.longitude],
			size: 0.07
		}))}
	/>

	<Table {data} />
</main>

<footer class="flex items-center justify-between bg-black p-4 text-center text-xs text-white">
	<p>
		Data sourced from:
		<a
			target="_blank"
			rel="noopener noreferrer"
			class="underline hover:text-gray-400"
			href="https://api.spacexdata.com/v4/starlink"
		>
			SpaceX API
		</a>
	</p>

	<p>
		by:
		<a
			target="_blank"
			rel="noopener noreferrer"
			href="https://x.com/zavbala"
			class="underline hover:text-gray-400"
		>
			zavbala
		</a>
	</p>
</footer>
