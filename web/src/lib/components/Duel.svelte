<script lang="ts">
	import { onMount } from 'svelte';

	// Both screens of one Fireball Duel. They are a single video, 440 px each with 56 px between them, so they cannot
	// drift apart; the clip path cuts it into two phones. It was recorded from two copies of samples/three-tps playing
	// each other, with their Bluetooth messages passed between them on one computer.
	let video: HTMLVideoElement;
	let paused = $state(true);

	onMount(() => {
		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
	});
</script>

<div class="relative aspect-[936/952] w-full p-1.5">
	<svg width="0" height="0" class="absolute" aria-hidden="true">
		<clipPath id="two-phones" clipPathUnits="objectBoundingBox">
			<rect width="0.4701" height="1" rx="0.055" ry="0.0541" />
			<rect x="0.5299" width="0.4701" height="1" rx="0.055" ry="0.0541" />
		</clipPath>
	</svg>
	<div class="relative size-full">
		<div class="phone left-0"></div>
		<div class="phone right-0"></div>
		<video
			bind:this={video}
			bind:paused
			src="/screenshots/duel.mp4"
			poster="/screenshots/duel.jpg"
			width="936"
			height="952"
			class="relative size-full [clip-path:url(#two-phones)]"
			aria-label="Two phones playing the same Fireball Duel: a fireball thrown on one arrives on the other"
			muted
			loop
			playsinline
			preload="auto"
		></video>
		<!-- Between the phones, where it covers none of the game's own buttons. -->
		<button
			type="button"
			class="btn btn-circle absolute bottom-3 left-1/2 min-h-11 min-w-11 -translate-x-1/2 border-line-strong bg-base-300"
			aria-label={paused ? 'Play the video' : 'Pause the video'}
			onclick={() => (paused = !paused)}
		>
			<svg viewBox="0 0 24 24" class="size-4 fill-current" aria-hidden="true">
				<path d={paused ? 'M7 4.5v15l12-7.5z' : 'M6 5h4v14H6zM14 5h4v14h-4z'} />
			</svg>
		</button>
	</div>
</div>

<style>
	.phone {
		position: absolute;
		inset-block: 0;
		width: 47.01%;
		border-radius: 11.7% / 5.41%;
		box-shadow:
			0 0 0 5px var(--color-base-300),
			0 0 0 6px var(--color-line-strong);
	}
</style>
