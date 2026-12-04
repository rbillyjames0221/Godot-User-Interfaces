# Godot 4 MMORPG UI Showcase

This standalone example demonstrates real Godot Control widgets, not a raster screenshot.

Open project.godot in Godot 4.5+ and run scenes/showcase.tscn. Open scenes/buttons.tscn for the standalone 30-style Button playground.

## Included native controls

- MMOPlayerHUD — player portrait, HP/MP/SP, set_stats()
- MMOActionBar — eight skills, keyboard 1–8, mouse/touch presses, cooldown timer, action_triggered signal
- MMOItemSlot — native get_drag_data/can_drop_data/drop_data hooks
- MMOInventory — draggable slots, item inspection, item_moved signal
- MMOQuestTracker — tracked quests and quest_clicked signal
- MMOChat — message history, input, submit signal
- MMOMinimap — native drawing and heading
- MMOThemeFactory — generates Godot Theme/StyleBoxFlat values from the exported JSON tokens
- MMOButtonFactory — 30 native Godot Button variants built from editable StyleBoxFlat presets
- MMOButtonGallery — interactive 30-style gallery; accessible in the main demo via Buttons (B)
- MMOUiShowcase — arranges the widgets and applies browser-exported normalized HUD coordinates

## Integration

Copy addons/mmoui into your project. Theme files are in addons/mmoui/themes. For server data, listen to the item_moved/action_triggered/chat/message_submitted signals and validate intent on the backend before applying persistent effects.

These widgets are original *starter* implementations, not complete MMO commerce, chat moderation, raid algorithms or multiplayer networking.

## Browser-to-Godot layout editor

The website Arrange HUD mode saves normalized coordinates in theme_config.json under hud_positions[layout_id@input_profile]. The native demo loads these coordinates and applies them at runtime. This is a complete starter for custom placement, not a grid-snapping/animation authoring suite.

## Compatibility

GDScript source targets Godot 4.x native Controls, with Compatibility renderer configuration for potential WebGL2 exports. Runtime/platform certification is pending; test in Godot before shipping to Windows, macOS, Android or iOS.
