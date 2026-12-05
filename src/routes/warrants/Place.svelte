<script module>
	export interface TPlace {
		zip: string;
		owner: string;
		additionalDetails: string;
	}
</script>

<script lang="ts">
	let { place = $bindable<TPlace>() } = $props();
</script>

<div>
	<label>
		ZIP
		<input placeholder="ZIP" bind:value={place.zip} />
	</label>
</div>

<div>
	<label>
		<input type="checkbox" />
		Autoriser à fouiller les véhicules sur place
	</label>
</div>

<div>
	<label>
		<input type="checkbox" />
		Autoriser à fouiller les personnes présentes sur palce
	</label>
</div>

<div>
	<label>
		Appartenant à
		<input placeholder="Bob MORAN" bind:value={place.owner} />
	</label>
</div>

<div>
	<label>
		Complément
		<input placeholder="" bind:value={place.additionalDetails} />
	</label>
</div>
