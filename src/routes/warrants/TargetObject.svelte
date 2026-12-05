<script lang="ts">
	import Phone, { type TPhone } from './Phone.svelte';
	import Place from './Place.svelte';

	type TargetObject = ({ type: 'phone' } & TPhone) | ({ type: 'place' } & TPlace);

	let { object = $bindable<TargetObject>() } = $props();

	let phone = $state<TPhone>({});
	let place = $state<TPlace>({});

	let type = $state<'phone' | 'place'>('phone');

	$effect(() => {
		switch (type) {
			case 'phone': {
				object = phone;
				break;
			}

			case 'place': {
				object = place;
				break;
			}
		}
	});
</script>

<select bind:value={type}>
	<option value="phone">Téléphone</option>
	<option value="place">Lieu</option>
	<option>Personne</option>
	<option>Véhicule</option>
	<option>Autre</option>
</select>

{#if type == 'phone'}
	<Phone bind:phone />
{:else if type == 'place'}
	<Place bind:place />
{/if}
