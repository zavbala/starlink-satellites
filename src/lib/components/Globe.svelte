<script lang="ts">
	import { onMount } from 'svelte';
	import createGlobe from 'cobe';
	import { spring } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';

	let { markers } = $props();

	let x = spring(0, {
		duration: 200,
		stiffness: 0.04,
		damping: 0.4,
		precision: 0.005,
		easing: cubicOut
	});

	let phi = 0;
	let theta = 0.4;
	let canvas: HTMLCanvasElement;
	let pointerInteractionMovement = 0;
	let pointerInteracting: null | number = null;

	onMount(() => {
		createGlobe(canvas, {
			theta,
			phi: 0,
			dark: 1,
			scale: 1,
			diffuse: 1.2,
			width: 300 * 2,
			height: 300 * 2,
			mapBrightness: 6,
			mapSamples: 16000,
			devicePixelRatio: 2,
			glowColor: [1, 1, 1],
			baseColor: [0.3, 0.3, 0.3],
			markerColor: [0.1, 0.8, 1],
			markers: [...markers],
			onRender: (state) => {
				if (!pointerInteracting) {
					phi += 0.009;
					// theta+=0.009;
				}
				state.phi = phi + $x;
				// state.theta =theta+$x;
				// for vertical rotation use theta
			}
		});
	});
</script>

<canvas
	bind:this={canvas}
	onpointerdown={(e) => {
		pointerInteracting = e.clientX - pointerInteractionMovement;
		canvas.style.cursor = 'grabbing';
	}}
	onpointerup={() => {
		pointerInteracting = null;
		canvas.style.cursor = 'grab';
	}}
	onpointerout={() => {
		pointerInteracting = null;
		canvas.style.cursor = 'grab';
	}}
	onmousemove={(e) => {
		if (pointerInteracting !== null) {
			console.log('working');
			let delta = e.clientX - pointerInteracting;
			pointerInteractionMovement = delta;
			x.set(delta / 200);
		}
	}}
	style="width: 300px; height: 300px; cursor: grab;"
>
</canvas>
