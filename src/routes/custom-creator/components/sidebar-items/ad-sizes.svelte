<script lang="ts">
	import sidebar from '$lib/stores/sidebar';
	import PresetItem from './preset-item.svelte';
	import { OptionWrapper } from '$lib/components/tools';
	import { Button, Input, Icon } from '$lib/components/ui';
	import { AdSizes, AdSizesList } from '../../constants/ad-sizes';
	import { CoverCreator, CustomSize } from '../adsize-suboptions';
	let preset = AdSizes.NONE;

	const handleOpenSubOption = (p: AdSizes) => () => {
		preset = p;
		sidebar.openSubOption();
	};
</script>

<OptionWrapper>
	{#snippet main()}
		<div class="flex flex-col items-start justify-start gap-4">
			<Input placeholder="Search for an Ad Size">
				{#snippet leftSlot()}
					<Icon name="Search" class="size-4 fill-gray-500" />
				{/snippet}
			</Input>

			<div class="flex w-full flex-col items-start justify-start gap-8">
				<div class="flex w-full flex-col gap-2">
					<div class="flex w-full flex-col gap-1">
						<span class="text-sm font-semibold text-gray-500">Presets</span>
						<hr class="border-gray-300" />
					</div>
					<div class="grid grid-cols-4 gap-3">
						{#each AdSizesList as item}
							<PresetItem {item} />
						{/each}
					</div>
				</div>

				<div class="flex w-full flex-col gap-4">
					<div class="flex w-full flex-col gap-1">
						<span class="text-sm font-semibold text-gray-500">Custom</span>
						<hr class="border-gray-300" />
					</div>
					<Button
						grow
						role="secondary"
						variant="outline"
						rightIcon="CaretRight"
						onclick={handleOpenSubOption(AdSizes.CUSTOM_SIZE)}
					>
						Custom Size
					</Button>
				</div>

				<div class="flex w-full flex-col gap-4">
					<div class="flex w-full flex-col gap-1">
						<span class="text-sm font-semibold text-gray-500">More</span>
						<hr class="border-gray-300" />
					</div>
					<Button
						grow
						role="secondary"
						variant="outline"
						rightIcon="CaretRight"
						onclick={handleOpenSubOption(AdSizes.COVER_CREATOR)}
					>
						Cover Creator
					</Button>
					<Button grow role="secondary" variant="outline" rightIcon="CaretRight">
						3D Book Creator
					</Button>
				</div>
			</div>
		</div>
	{/snippet}
	{#snippet suboption()}
		<div class="flex w-full flex-col gap-8">
			{#if preset === AdSizes.CUSTOM_SIZE}
				<CustomSize />
			{:else if preset === AdSizes.COVER_CREATOR}
				<CoverCreator />
			{/if}
		</div>
	{/snippet}
</OptionWrapper>
