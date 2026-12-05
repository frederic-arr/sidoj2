<script lang="ts">
	import Editable from './Editable.svelte';
	import TargetObject from './TargetObject.svelte';
	import Objet from './TargetObject.svelte';

	interface Phone {
		number?: string;
		details?: string;
	}

	interface Place {
		zip?: string;
		details?: string;
	}

	let object: TargetObject | undefined = $state();

	let title = $state('');
	let zip = $state('');
	let owner = $state('');
	let canChangeType = $derived(title == '' && zip == '' && owner == '');
</script>

<!-- 
<form>
	<fieldset>
		<legend>Objet de la perquisition</legend>
		<Objet bind:object />
	</fieldset>
</form> -->

<Editable />

<!-- <table>
	<tbody>
		<tr>
			<td>
				<select disabled={!canChangeType}>
					<option>Personne</option>
					<option>Bien immobilier</option>
					<optgroup label="Bien mobilier">
						<option>Véhicule</option>
						<option>Téléphone</option>
					</optgroup>
				</select>
			</td>
			<td>
				<input bind:value={title} /> en ZIP <input bind:value={zip} /> appartenant à
				<input bind:value={owner} />
			</td>
		</tr>
	</tbody>
</table> -->
