# Godot 4 MMORPG UI Showcase

This standalone example demonstrates real Godot Control widgets, not a raster screenshot.

Open project.godot in Godot 4.5+ and run scenes/showcase.tscn.

## Included native controls

- MMOPlayerHUD — player portrait, HP/MP/SP, set_stats()
- MMOActionBar — eight skills, keyboard 1–8, mouse/touch presses, cooldown timer, action_triggered signal
- MMOItemSlot — native get_drag_data/can_drop_data/drop_data hooks
- MMOInventory — draggable slots, item inspection, item_moved signal
- MMOQuestTracker — tracked quests and quest_clicked signal
- MMOChat — message history, input, submit signal
- MMOMinimap — native drawing and heading
- MMOThemeFactory — generates Godot Theme/StyleBoxFlat values from the exported JSON tokens
- MMOUiShowcase — arranges the components and demonstrates interaction

## Integration

Copy addons/mmoui into your project. Theme files are in addons/mmoui/themes. For server data, listen to the item_moved/action_triggered/chat/message_submitted signals and validate intent on the backend before applying persistent effects.

These widgets are original *starter* implementations, not complete MMO commerce, chat moderation, raid algorithms or multiplayer networking.

## Compatibility

GDScript source targets Godot 4.x native Controls, with Compatibility renderer configuration for potential WebGL2 exports. Runtime/platform certification is pending; test in Godot before shipping to Windows, macOS, Android or iOS.
