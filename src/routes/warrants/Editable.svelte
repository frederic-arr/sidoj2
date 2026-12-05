<script lang="ts">
	import { Deferred } from '#lib/promise.ts';
	import type { Action } from 'svelte/action';

	let editing = $state(false);
	let value = $state('Test ababa ababababa');
	let hasClickedMore: Deferred<boolean> | null = null;
	let pendingMoreClicks: NodeJS.Timeout | undefined = undefined;

	function preventSelectionOnDoubleClick(ev: MouseEvent) {
		// console.log(ev.detail);
		if (ev.ctrlKey) return;

		// if (ev.detail == 2) {
		// 	ev.preventDefault();

		// 	clearTimeout(pendingTripleClickTimeout);
		// 	hasTripleClicked?.reject();
		// 	hasTripleClicked = new Deferred();

		// 	pendingTripleClickTimeout = setTimeout(() => {
		// 		hasTripleClicked?.resolve(false);
		// 		pendingTripleClickTimeout = undefined;
		// 	}, 110);
		// 	return;
		// }

		// if (ev.detail > 2) {
		// 	clearTimeout(pendingTripleClickTimeout);
		// 	hasTripleClicked?.resolve(true);
		// 	hasTripleClicked = null;
		// 	pendingTripleClickTimeout = undefined;
		// 	return;
		// }
	}

	function handleDoubleCLick(ev: MouseEvent) {}

	function handleClick(ev: MouseEvent) {
		if (ev.ctrlKey) return;

		clearTimeout(pendingMoreClicks);
		hasTripleClicked?.reject();
		hasTripleClicked = new Deferred();

		editing = true;
	}

	async function enterEditMode(ev: MouseEvent) {
		console.log(ev);
		if (ev.ctrlKey) return;
		// if (hasTripleClicked == null) return;
		// if (await hasTripleClicked) return;

		editing = true;
	}

	function exitEditMode() {
		editing = false;
	}

	const focusInput: Action = (node) => {
		node.focus();
	};
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- <div onmousedown={preventSelectionOnDoubleClick} onclick={enterEditMode}> -->
<div ondblclick={console.log} onclick={console.log}>
	{#if editing}
		<input use:focusInput onfocusout={exitEditMode} bind:value />
	{:else}
		{value}
	{/if}
</div>

<style>
	div {
		display: inline-block;
		border: 1px solid lightgray;
		height: 32px;
		min-width: 64px;
	}
</style>
