<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href="https://www.starlink.com/assets/favicons/favicon.ico" />
</svelte:head>

{@render children?.()}
