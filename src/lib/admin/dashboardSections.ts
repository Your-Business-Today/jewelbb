export interface DashboardSection {
	href: string;
	title: string;
	count: number | null;
	unit: string;
	blurb: string;
	icon: string;
}

export interface DashboardCounts {
	projectCount: number | null;
	contentPageCount: number | null;
	slideCount: number | null;
	staffCount: number | null;
	badgeCount: number | null;
	testimonialCount: number | null;
	sectionCount: number | null;
	rtwCount: number | null;
}

type SectionDefinition = Omit<DashboardSection, 'count'> & { countOf: keyof DashboardCounts };

const sectionDefinitions: SectionDefinition[] = [
	{
		href: '/admin/projects',
		title: 'Projects',
		countOf: 'projectCount',
		unit: 'portfolio projects',
		blurb: 'Pages, descriptions and photo galleries',
		icon: 'M3 21V8l9-5 9 5v13h-6v-7h-6v7H3z'
	},
	{
		href: '/admin/content',
		title: 'Page text',
		countOf: 'contentPageCount',
		unit: 'editable pages',
		blurb: 'Headings and copy on every page of the site',
		icon: 'M4 4h16v3H4V4zm0 5h10v2H4V9zm0 4h16v2H4v-2zm0 4h10v2H4v-2z'
	},
	{
		href: '/admin/slideshow',
		title: 'Slideshow',
		countOf: 'slideCount',
		unit: 'homepage photos',
		blurb: 'The rotating photos at the top of the homepage',
		icon: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 12h14l-4.5-6-3.5 4.5-2.5-3L5 17z'
	},
	{
		href: '/admin/staff',
		title: 'Staff',
		countOf: 'staffCount',
		unit: 'team members',
		blurb: 'Names, roles, bios and photos',
		icon: 'M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-8 2-8 5v2h16v-2c0-3-4-5-8-5z'
	},
	{
		href: '/admin/badges',
		title: 'Badges',
		countOf: 'badgeCount',
		unit: 'accreditation badges',
		blurb: 'The logo strip on the homepage — add, hide or remove',
		icon: 'M12 2l2.5 5.1 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 2z'
	},
	{
		href: '/admin/testimonials',
		title: 'Testimonials',
		countOf: 'testimonialCount',
		unit: 'client quotes',
		blurb: 'Quotes on the homepage, contact page and brochure',
		icon: 'M6 6h5v5H8a2 2 0 0 0 2 2v2a4 4 0 0 1-4-4V6zm8 0h5v5h-3a2 2 0 0 0 2 2v2a4 4 0 0 1-4-4V6z'
	},
	{
		href: '/admin/brochure',
		title: 'Brochures',
		countOf: 'sectionCount',
		unit: 'brochures',
		blurb: 'Build print-quality brochures, download as PDF',
		icon: 'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 5h8v2H8V8zm0 4h8v2H8v-2z'
	},
	{
		href: '/admin/rtw',
		title: 'RTW checks',
		countOf: 'rtwCount',
		unit: 'logged submissions',
		blurb: 'Right to Work checks made before /rtw closed',
		icon: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3zm-1 13-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 6z'
	}
];

export function dashboardSections(counts: DashboardCounts): DashboardSection[] {
	return sectionDefinitions.map(({ countOf, ...section }) => ({ ...section, count: counts[countOf] }));
}
