<script lang="ts">
	let time = $state(new Date());

	$effect(() => {
		const interval = setInterval(() => {
			time = new Date();
		}, 1000);

		return () => clearInterval(interval);
	});
</script>

<time class="font-mono text-sm text-white">
	{time.toLocaleTimeString('en-US', { hour12: false })}
</time>
