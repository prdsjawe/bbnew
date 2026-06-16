<script lang="ts">
	let { key, layer }: Workspace.LayerProps = $props();
	let textLayer = layer as Design.TextLayer;

	const verticalAlignMap = {
		top: 'flex-start',
		middle: 'center',
		bottom: 'flex-end'
	} as const;

	const handleClick = () => {};
	const handleKeydown = () => {};
	const handleRightClick = () => {};
</script>

<div
	id={key}
	role="button"
	tabindex="0"
	data-layer={layer.type}
	onclick={handleClick}
	onkeydown={handleKeydown}
	oncontextmenu={handleRightClick}
	style:position="absolute"
	style:top="0"
	style:left="0"
	style:user-select="none"
	style:z-index={layer.z}
	style:padding="2px"
	style:width={layer.transform.width}
	style:height={layer.transform.height}
	style:display={layer.hidden ? 'none' : 'block'}
	style:transform="translate({layer.transform.x}px, {layer.transform.rotation}deg) scale({layer
		.transform.flipX
		? -1
		: 1}, {layer.transform.flipY ? -1 : 1})"
>
	<div
		style:display="flex"
		style:width="100%"
		style:height="100%"
		style:font-family={textLayer.fontFamily}
		style:font-size="{textLayer.fontSize}px"
		style:font-weight={textLayer.fontWeight}
		style:font-style={textLayer.fontStyle}
		style:line-height={textLayer.lineHeight}
		style:letter-spacing={textLayer.letterSpacing != null
			? `${textLayer.letterSpacing}px`
			: undefined}
		style:text-align={textLayer.align}
		style:align-items={textLayer.verticalAlign
			? verticalAlignMap[textLayer.verticalAlign]
			: 'flex-start'}
		style:justify-content={textLayer.align === 'center'
			? 'center'
			: textLayer.align === 'right'
				? 'flex-end'
				: 'flex-start'}
		style:color={textLayer.fill}
		style:padding={textLayer.padding
			? `${textLayer.padding.top}px ${textLayer.padding.right}px ${textLayer.padding.bottom}px ${textLayer.padding.left}px`
			: undefined}
	>
		{textLayer.text}
	</div>
</div>
