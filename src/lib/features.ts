interface FeatureItem {
	title: string;
	text: string;
}

export interface FeatureGroup {
	id: string;
	title: string;
	summary: string;
	items: FeatureItem[];
}

export const FEATURES: FeatureGroup[] = [
	{
		id: "layout",
		title: "Channels and layout",
		summary: "Splits, tabs, pinned channels",
		items: [
			{
				title: "Splits",
				text: "Open channels side by side or stacked, and drag the dividers to resize them.",
			},
			{
				title: "Tabs",
				text: "Group several channels into one split and switch between them.",
			},
			{
				title: "Pinned channels",
				text: "Pin the chats you live in to the sidebar and drag them into order.",
			},
			{
				title: "Collapsible sidebar",
				text: "Hide the sidebar to give chat the whole window.",
			},
		],
	},
	{
		id: "chat",
		title: "Chat",
		summary: "Replies, polls, predictions, shared chat",
		items: [
			{
				title: "Replies",
				text: "See what a message answers and jump straight to the original.",
			},
			{
				title: "Pinned messages",
				text: "A channel's pinned message stays above the conversation.",
			},
			{
				title: "Polls and predictions",
				text: "See them as they run, without leaving chat.",
			},
			{
				title: "Shared chat and guest stars",
				text: "In a collaborative stream, each message shows which channel it came from.",
			},
			{
				title: "Events",
				text: "Subs, gift subs, raids, combos, watch streaks, and point redemptions render inline.",
			},
		],
	},
	{
		id: "emotes",
		title: "Emotes and badges",
		summary: "7TV, BTTV, FFZ built in",
		items: [
			{
				title: "7TV, BTTV, and FFZ",
				text: "Third-party emotes work without any browser extensions.",
			},
			{
				title: "Live emote sets",
				text: "7TV emote changes show up as they happen.",
			},
			{
				title: "Badges",
				text: "FFZ and BTTV badges appear next to Twitch's own.",
			},
			{
				title: "GIF emotes",
				text: "Animated emotes play in chat.",
			},
		],
	},
	{
		id: "moderation",
		title: "Moderation",
		summary: "User cards, commands, mod settings",
		items: [
			{
				title: "User cards",
				text: "Click a username to open a card with their profile and actions.",
			},
			{
				title: "Commands",
				text: "Twitch's slash commands, from /ban and /timeout to /poll, /prediction, and /block-term.",
			},
			{
				title: "Moderation settings",
				text: "Settings for how moderation actions behave.",
			},
			{
				title: "Whispers",
				text: "Your whole whisper history, in the same window as your chats.",
			},
		],
	},
	{
		id: "personal",
		title: "Highlights and themes",
		summary: "Highlights, themes, updates",
		items: [
			{
				title: "Highlights",
				text: "Highlight messages by keyword, whole word, or regular expression.",
			},
			{
				title: "Custom themes",
				text: "Restyle the whole app with a stylesheet, or install one from the community.",
			},
			{
				title: "Automatic updates",
				text: "New versions install themselves.",
			},
		],
	},
];
