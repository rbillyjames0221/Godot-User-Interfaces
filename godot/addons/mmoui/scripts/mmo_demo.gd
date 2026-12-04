extends Control
class_name MMOUiShowcase

## A functional, server-independent Godot UI demonstration.
## Run scenes/showcase.tscn in Godot to exercise the real native controls.

const ThemeFactory = preload("res://addons/mmoui/scripts/mmo_theme_factory.gd")
const PlayerHUD = preload("res://addons/mmoui/scripts/mmo_player_hud.gd")
const ActionBar = preload("res://addons/mmoui/scripts/mmo_action_bar.gd")
const Inventory = preload("res://addons/mmoui/scripts/mmo_inventory.gd")
const QuestTracker = preload("res://addons/mmoui/scripts/mmo_quest_tracker.gd")
const Chat = preload("res://addons/mmoui/scripts/mmo_chat.gd")
const Minimap = preload("res://addons/mmoui/scripts/mmo_minimap.gd")
const ButtonGallery = preload("res://addons/mmoui/scripts/mmo_button_gallery.gd")

var _background: ColorRect
var _player: Control
var _skills: Control
var _inventory: Control
var _quests: Control
var _chat: Control
var _map: Control
var _inventory_button: Button
var _buttons_overlay: Control
var _buttons_button: Button
var _joystick: Button
var _status: Label
var _hint: Label
var _theme_config: Dictionary = {}


func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_theme_config = ThemeFactory.load_config("res://addons/mmoui/themes/theme_config.json")
	theme = ThemeFactory.from_tokens(_theme_config)
	_build()
	call_deferred("_reflow")
	resized.connect(_reflow)


func _build() -> void:
	_background = ColorRect.new()
	_background.color = Color("#101B2B")
	add_child(_background)
	_background.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_background.mouse_filter = Control.MOUSE_FILTER_IGNORE

	var horizon := ColorRect.new()
	horizon.color = Color("#203C48")
	_background.add_child(horizon)
	horizon.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	horizon.offset_top = 220.0
	horizon.mouse_filter = Control.MOUSE_FILTER_IGNORE

	var world_label := Label.new()
	world_label.text = "✦   THE FORGOTTEN HIGHLANDS   ✦"
	world_label.add_theme_font_size_override("font_size", 20)
	world_label.add_theme_color_override("font_color", Color("#B6C2D8"))
	world_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	add_child(world_label)
	world_label.set_anchors_and_offsets_preset(Control.PRESET_TOP_WIDE)
	world_label.position.y = 110.0
	world_label.mouse_filter = Control.MOUSE_FILTER_IGNORE

	_hint = Label.new()
	_hint.text = "NATIVE GODOT CONTROL DEMO  ·  1–8 SKILLS  ·  INVENTORY DRAG & DROP"
	_hint.add_theme_font_size_override("font_size", 11)
	_hint.add_theme_color_override("font_color", Color("#8EACC5"))
	_hint.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	add_child(_hint)
	_hint.set_anchors_and_offsets_preset(Control.PRESET_TOP_WIDE)
	_hint.position.y = 146.0
	_hint.mouse_filter = Control.MOUSE_FILTER_IGNORE

	_player = PlayerHUD.new()
	add_child(_player)
	_player.set_stats("Aether Knight", 65, 86, 72, 93)

	_quests = QuestTracker.new()
	add_child(_quests)
	_quests.quest_clicked.connect(_on_quest_clicked)

	_map = Minimap.new()
	add_child(_map)

	_chat = Chat.new()
	add_child(_chat)
	_chat.message_submitted.connect(_on_chat)

	_skills = ActionBar.new()
	add_child(_skills)
	_skills.action_triggered.connect(_on_action)

	_inventory = Inventory.new()
	add_child(_inventory)
	_inventory.visible = false
	_inventory.item_selected.connect(_on_item_selected)
	_inventory.item_moved.connect(_on_item_moved)

	_buttons_overlay = ButtonGallery.new()
	_buttons_overlay.visible = false
	_buttons_overlay.z_index = 15
	_buttons_overlay.variant_activated.connect(_on_button_variant)
	add_child(_buttons_overlay)

	_buttons_button = Button.new()
	_buttons_button.text = "✦  Buttons (B)"
	_buttons_button.tooltip_text = "Show 30 native Godot Button design variants"
	_buttons_button.pressed.connect(_toggle_buttons)
	add_child(_buttons_button)

	_inventory_button = Button.new()
	_inventory_button.text = "▦  Inventory (I)"
	_inventory_button.tooltip_text = "Toggle inventory · Keyboard I"
	_inventory_button.pressed.connect(_toggle_inventory)
	add_child(_inventory_button)

	_joystick = Button.new()
	_joystick.text = "◎"
	_joystick.custom_minimum_size = Vector2(82, 82)
	_joystick.tooltip_text = "Touch movement mock · Integrate with your character controller"
	_joystick.visible = false
	add_child(_joystick)

	_status = Label.new()
	_status.text = "Interactive native HUD · Press 1–8 to cast a skill"
	_status.add_theme_font_size_override("font_size", 12)
	_status.add_theme_color_override("font_color", Color("#D2CBFF"))
	_status.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	add_child(_status)


func _reflow() -> void:
	if _player == null:
		return
	var view := get_viewport_rect().size
	var width := view.x
	var height := view.y
	var compact := width < 800.0
	_player.position = Vector2(18, 18)
	_player.size = Vector2(258, 88)
	_player.scale = Vector2.ONE if not compact else Vector2(0.85, 0.85)
	_quests.visible = not compact
	_quests.position = Vector2(18, 126)
	_quests.size = Vector2(236, 170)
	_chat.visible = not compact
	_chat.position = Vector2(18, height - 206)
	_chat.size = Vector2(280, 181)
	_map.position = Vector2(width - (124 if compact else 170), 18)
	_map.size = Vector2(110, 110) if compact else Vector2(150, 150)
	_skills.scale = Vector2(0.71, 0.71) if compact else Vector2.ONE
	_skills.position = Vector2(maxf(10, width - (295 if compact else 432)) * 0.5, height - (74 if compact else 88))
	_buttons_button.position = Vector2(width - 311, height - 63)
	_buttons_button.size = Vector2(144, 41)
	_buttons_overlay.scale = Vector2(0.58, 0.58) if compact else Vector2.ONE
	_buttons_overlay.position = Vector2(maxf(8, (width - (340 if compact else 565)) * 0.5), maxf(15, (height - (250 if compact else 425)) * 0.5))
	_inventory_button.position = Vector2(width - 158, height - 63)
	_inventory_button.size = Vector2(141, 41)
	_inventory.position = Vector2(maxf(8, (width - 345) * 0.5), maxf(15, (height - 330) * 0.5))
	_inventory.size = Vector2(345, 330)
	_joystick.visible = compact
	_joystick.position = Vector2(27, height - 156)
	_status.position = Vector2(width * 0.26, 38 if compact else 38)
	_status.size = Vector2(width * 0.48, 35)
	_hint.visible = not compact
	_apply_exported_positions(view)


func _apply_exported_positions(view: Vector2) -> void:
	# Browser-arranged HUD positions are exported as normalized coordinates.
	# Coordinates remain adaptable to game resolution; designers should
	# review safe-area and device-specific bindings in their own project.
	var profiles: Dictionary = _theme_config.get("hud_positions", {})
	var key := String(_theme_config.get("layout_id", "classic")) + "@" + String(_theme_config.get("input_profile", "desktop"))
	var mapping: Dictionary = profiles.get(key, {})
	var targets: Dictionary = {
		"player": _player,
		"quests": _quests,
		"minimap": _map,
		"skills": _skills,
		"chat": _chat,
		"menu": _inventory_button
	}
	for id: String in mapping.keys():
		if not targets.has(id):
			continue
		var node: Control = targets[id]
		if node == null:
			continue
		var xy: Dictionary = mapping[id]
		var x := clampf(float(xy.get("x", 0.0)), 0.0, 1.0) * view.x
		var y := clampf(float(xy.get("y", 0.0)), 0.0, 1.0) * view.y
		node.position = Vector2(
			clampf(x, 0.0, maxf(0.0, view.x - node.size.x * node.scale.x)),
			clampf(y, 0.0, maxf(0.0, view.y - node.size.y * node.scale.y))
		)


func _toggle_inventory() -> void:
	_inventory.visible = not _inventory.visible


func _toggle_buttons() -> void:
	_buttons_overlay.visible = not _buttons_overlay.visible


func _on_button_variant(style: String) -> void:
	_status.text = "Button design: " + style


func _on_action(index: int) -> void:
	_status.text = "Ability %d activated · UI cooldown started" % (index + 1)


func _on_quest_clicked(id: String) -> void:
	_status.text = "Quest selected: " + id


func _on_chat(message: String) -> void:
	_status.text = "Message sent locally: " + message.substr(0, 45)


func _on_item_selected(_index: int, item: Dictionary) -> void:
	if not item.is_empty():
		_status.text = "Selected " + String(item.get("name", "item"))


func _on_item_moved(start: int, finish: int) -> void:
	_status.text = "Move requested: slot %d → slot %d" % [start, finish]


func _unhandled_key_input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_I:
			_toggle_inventory()
			get_viewport().set_input_as_handled()
		elif event.keycode == KEY_B:
			_toggle_buttons()
			get_viewport().set_input_as_handled()
