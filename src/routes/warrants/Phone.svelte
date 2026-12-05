<script module>
	export interface TPhone {
		lineNumber: string;
		owner: string;
		inventoryNumber: string;
		additionalDetails: string;
	}
</script>

<script lang="ts">
	let { phone = $bindable() }: { phone: TPhone } = $props();
</script>

<div>
	<label>
		N° de téléphone
		<input placeholder="555-9999" bind:value={phone.lineNumber} />
	</label>
</div>

<div>
	<label>
		N° d'inventaire
		<input placeholder="GH987431" bind:value={phone.inventoryNumber} />
	</label>
</div>

<div>
	<label>
		Appartenant à
		<input placeholder="Bob MORAN" bind:value={phone.owner} />
	</label>
</div>

<div>
	<label>
		Complément
		<input placeholder="" bind:value={phone.additionalDetails} />
	</label>
</div>
