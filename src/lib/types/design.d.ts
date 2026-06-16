declare global {
	namespace Design {
		interface Details {
			id: string;
			userId: string;
			projectName: string;
			version: string;
			units: 'px' | 'in' | 'cm';
			dpi: number;
			width: number;
			height: number;
			createdAt: string;
			modifiedAt: string;
		}

		type LinearGradientDirection =
			| 'to top'
			| 'to top right'
			| 'to right top'
			| 'to right'
			| 'to bottom right'
			| 'to right bottom'
			| 'to bottom'
			| 'to bottom left'
			| 'to left bottom'
			| 'to left'
			| 'to top left'
			| 'to left top'
			| `${number}deg`
			| `${number}rad`
			| `${number}turn`;

		type Background =
			| { type: 'solid'; color: string; opacity?: number }
			| {
					type: 'gradient';
					from: string;
					to: string;
					direction: LinearGradientDirection;
					opacity?: number;
			  }
			| {
					type: 'image';
					previewSrc: string;
					imageSrc: string;
					alt: string;
					top: number;
					left: number;
					opacity?: number;
			  };

		interface Canvas {
			width: number;
			height: number;
			adSize: boolean;
			background: Background;
			snap: {
				enabled: boolean;
				gridSize?: number;
				smartGuides?: boolean;
			};
		}

		type BlendMode =
			| 'normal'
			| 'multiply'
			| 'screen'
			| 'overlay'
			| 'darken'
			| 'lighten'
			| 'color-dodge'
			| 'color-burn'
			| 'hard-light'
			| 'soft-light'
			| 'difference'
			| 'exclusion'
			| 'hue'
			| 'saturation'
			| 'color'
			| 'luminosity';

		interface Transform2D {
			x: number;
			y: number;
			width: string;
			height: string;
			rotation?: number;
			flipX?: boolean;
			flipY?: boolean;
		}

		type CornerRadius =
			| number
			| { topLeft: number; topRight: number; bottomRight: number; bottomLeft: number };

		interface Border {
			color: string;
			width: number;
			style?: 'solid' | 'dashed' | 'dotted';
		}

		interface VisualStyle {
			opacity?: number;
			blendMode?: BlendMode;
			border?: Border | null;
			cornerRadius?: CornerRadius;
			blur?: number;
		}

		type LayerType = 'image' | 'text' | 'svg' | 'group';
		interface BaseLayer {
			id: string;
			name?: string;
			type: LayerType;
			locked?: boolean;
			hidden?: boolean;
			selected?: boolean;
			z: number;
			transform: Transform2D;
		}

		interface NonGroupBase extends BaseLayer {
			type: 'image' | 'text' | 'svg';
			style?: VisualStyle;
		}

		interface ImageLayer extends NonGroupBase {
			type: 'image';
			width: number;
			height: number;
			assetRef?: string;
			src: string;
			preview: string;
			objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
			crop?: { x: number; y: number; width: number; height: number };
		}

		interface TextLayer extends NonGroupBase {
			type: 'text';
			text: string;
			fontFamily: string;
			fontSize: number;
			fontWeight?: number | 'normal' | 'bold';
			fontStyle?: 'normal' | 'italic' | 'oblique';
			lineHeight?: number;
			letterSpacing?: number;
			align?: 'left' | 'center' | 'right' | 'justify';
			verticalAlign?: 'top' | 'middle' | 'bottom';
			fill?: string;
			padding?: { top: number; right: number; bottom: number; left: number };
			autoResize?: 'none' | 'height' | 'width' | 'both';
		}

		interface SvgLayer extends NonGroupBase {
			type: 'svg';
			assetRef?: string;
			svgString?: string;
			fill?: string | null;
			stroke?: string | null;
			strokeWidth?: number;
		}

		interface GroupLayer extends BaseLayer {
			type: 'group';
			children: string[];
		}

		type Layer = ImageLayer | TextLayer | SvgLayer | GroupLayer;

		interface Metadata {
			width: number;
			height: number;
		}

		interface Document extends Details {
			canvas: Canvas;
			layers: Layer[];
		}

		interface Store extends Document {
			loaded: boolean;
			parentWidth: number;
			parentHeight: number;
			scaleFactor: number;
			imageScaleFactor: number;
		}

		type ImageLoadState = 'loading' | 'loaded' | 'failed';
	}

	namespace Workspace {
		interface Props {
			srcWidth: number;
			srcHeight: number;
			factor: number;
			children: Utils.Snippet;
		}

		interface LayerProps {
			key: string;
			layer: Design.Layer;
			factor?: number;
		}
	}
}

export {};
