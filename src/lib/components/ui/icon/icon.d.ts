declare global {
	namespace Icon {
		interface Props {
			name: Icon.Name;
			class: string;
		}

		type Name =
			| ''
			| 'ArrowRight'
			| 'BrandKit'
			| 'CaretDown'
			| 'CaretUpDown'
			| 'CaretRight'
			| 'CaretLeft'
			| 'Check'
			| 'Cross'
			| 'Dot'
			| 'DotsThree'
			| 'Download'
			| 'Eye'
			| 'Lock'
			| 'EyeSlash'
			| 'Home'
			| 'User'
			| 'Verified'
			| 'AdSize'
			| 'Templates'
			| 'Projects'
			| 'Background'
			| '3DBook'
			| 'Text'
			| 'Images'
			| 'Stamps'
			| 'Uploads'
			| 'Elements'
			| 'Music'
			| 'Search';
	}
}

export {};
