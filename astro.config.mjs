// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: '软件学社 Software House',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/XMU-Software-House/' }],
			sidebar: [
				{
					label: '关于我们',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: '关于我们', slug: 'about/about' },
					],
				},
				{
					label: '加入我们',
					items: [
						{ label: '加入我们', slug: 'join-us/join-us' },
						{ label: '2026年软件学社干事纳新录用名单', slug: 'join-us/2026-officer-recruitment-list' },
						{ label: '2026年软件学社干事纳新面试', slug: 'join-us/2026-officer-recruitment-interview' },
					],
				},
			],
		}),
	],
});
