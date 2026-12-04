extends PanelContainer
class_name MMOButtonGallery

## Interactive native Godot gallery for all 30 Button recipes.
## Reuse individual styles by calling MMOButtonFactory.create_button().
signal variant_activated(variant: String)

const Factory = preload("res://addons/mmoui/scripts/mmo_button_factory.gd")
const ThemeFactory = preload("res://addons/mmoui/scripts/mmo_theme_factory.gd")

var _status: Label
var _gallery: GridContainer


func _ready() -> void:
	custom_minimum_size = Vector2(565, 400)
	var frame := VBoxContainer.new()
	frame.add_theme_constant_override("separation", 9)
	add_child(frame)

	var heading := Label.new()
	heading.text = "✦  NATIVE BUTTON LIBRARY  ·  30 STYLE RECIPES"
	heading.add_theme_font_size_override("font_size", 13)
	frame.add_child(heading)

	var scroll := ScrollContainer.new()
	scroll.custom_minimum_size = Vector2(550, 310)
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	frame.add_child(scroll)
	_gallery = GridContainer.new()
	_gallery.columns = 4
	_gallery.add_theme_constant_override("h_separation", 12)
	_gallery.add_theme_constant_override("v_separation", 12)
	scroll.add_child(_gallery)

	var token_config: Dictionary = ThemeFactory.load_config("res://addons/mmoui/themes/theme_config.json")
	var options := {"colors": token_config.get("colors", {}), "radius": (token_config.get("shape", {}) as Dictionary).get("button_radius", 8)}
	for style: String in Factory.VARIANTS:
		var button: Button = Factory.create_button(style, style, options)
		button.pressed.connect(_on_pressed.bind(style))
		_gallery.add_child(button)

	_status = Label.new()
	_status.text = "Click a style · Keyboard and controller focus supported"
	_status.add_theme_font_size_override("font_size", 10)
	frame.add_child(_status)


func _on_pressed(style: String) -> void:
	_status.text = "Style selected: " + style
	variant_activated.emit(style)
