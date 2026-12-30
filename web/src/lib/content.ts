import type { Platform } from './install';

const version = '0.3.8';

export const site = {
	title: 'Barebone',
	tagline: 'Skip the store. Ship a link.',
	description: 'Add a few lines to your web manifest, and your site can use files, contacts, alarms and Bluetooth on Android, Mac and Linux.',
	version,
	android: 'Android 11+',
	// Cloudflare keeps a copy of each address for hours; the version makes a new release a new address.
	downloadHref: `/barebone.apk?v=${version}`
};

// Barebone for each platform. The install page offers the ones that are uploaded (scripts/publish-*.sh).
export const downloads: Partial<Record<Platform, { label: string; href: string; file: string }[]>> = {
	android: [{ label: 'Download for Android', href: site.downloadHref, file: 'Barebone.apk' }],
	mac: [{ label: 'Download for Mac', href: '/download/Barebone-mac.zip', file: 'Barebone-mac.zip' }],
	linux: [
		{ label: 'Debian and Ubuntu', href: '/download/barebone.deb', file: 'barebone.deb' },
		{ label: 'Arch', href: '/download/barebone.pkg.tar.zst', file: 'barebone.pkg.tar.zst' }
	]
};

export const capabilities = [
	{ title: 'Contacts', note: 'Read and edit' },
	{ title: 'Files', note: 'One folder, or all' },
	{ title: 'Calendar', note: 'Events on the device' },
	{ title: 'Alarms', note: 'Remind you when the app is closed' },
	{ title: 'Camera & mic', note: 'Photos, video, voice' },
	{ title: 'Location', note: 'Where you are' },
	{ title: 'NFC / BT / USB', note: 'Tags, devices, accessories' },
	{ title: 'Notifications', note: 'With buttons, from the system' },
	{ title: 'Background', note: 'On triggers, on Android' },
	{ title: 'Secure keys', note: 'Kept by the system’s key store' }
];

export const tryApps = [
	{
		id: 'calendar',
		name: 'Calendar',
		line: 'Your own calendar: see, add and change events.',
		installHref: 'https://barebone.dev/i#src=https%3A%2F%2Fcalendar.app.acsermely.hu%2F'
	},
	{
		id: 'localchat',
		name: 'localchat',
		line: 'Chat with nearby phones over Bluetooth, no internet needed.',
		installHref: 'https://barebone.dev/i#src=https%3A%2F%2Flocalchat.app.acsermely.hu%2F'
	},
	{
		id: 'three-tps',
		name: 'Fireball Duel',
		line: 'A 3D fireball duel between two phones over Bluetooth.',
		installHref: 'https://barebone.dev/i#src=https%3A%2F%2Fthree-tps.app.acsermely.hu%2F'
	}
];
