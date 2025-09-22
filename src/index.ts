import {
	map,
	rule,
	writeToProfile,
	toKey,
} from "karabiner.ts";

writeToProfile(
	"DK",
	[
		rule("Caps Lock -> Escape").manipulators([
			map("⇪")
				.toIfAlone("⎋", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("⎋")),
		]),

		rule("Right Shift -> Hyper").manipulators([
			map("r⇧")
				.toIfAlone("r⇧", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("r⇧"))
				.toIfHeldDown("r⇧", "r⌘⌥⌃", { halt: true }),
		]),

		// Home row mods
		rule("Home row mods - ctrl, alt, cmd, shift").manipulators([
			// Left hand
			map("a", "optionalAny")
				.toIfAlone("a", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("a"))
				.toIfHeldDown("l⌃"),
			map("s", "optionalAny")
				.toIfAlone("s", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("s"))
				.toIfHeldDown("l⌥"),
			map("d", "optionalAny")
				.toIfAlone("d", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("d"))
				.toIfHeldDown("l⌘"),
			map("f", "optionalAny")
				.toIfAlone("f", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("f", {}, { halt: true }))
				.toIfHeldDown("l⇧"),
			// Right hand
			map(";", "optionalAny")
				.toIfAlone(";", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey(";"))
				.toIfHeldDown("r⌃"),
			map("l", "optionalAny")
				.toIfAlone("l", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("l"))
				.toIfHeldDown("r⌥"),
			map("k", "optionalAny")
				.toIfAlone("k", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("k"))
				.toIfHeldDown("r⌘"),
			map("j", "optionalAny")
				.toIfAlone("j", {}, { halt: true })
				.toDelayedAction(toKey("vk_none"), toKey("j"))
				.toIfHeldDown("r⇧"),
		]),
	],
	{
		"basic.to_if_held_down_threshold_milliseconds": 120,
	}
);
