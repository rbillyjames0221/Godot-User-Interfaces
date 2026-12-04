extends RefCounted
class_name MMOButtonFactory

## Original, copyable native Godot Button recipe generator.
## All visuals are built with StyleBoxFlat; no external assets or shaders required.
## Layout, click handling, accessibility labels and server actions remain yours to wire.

const VARIANTS: Array[String] = [
	"Primary", "Secondary", "Outline", "Ghost", "Danger", "Success",
	"Warning", "Pill", "Square", "Raised", "Soft", "Glass",
	"Neon", "Pixel", "Medieval", "SciFi", "Holographic", "Icon",
	"Toggle", "Disabled", "Compact", "Large", "Metal", "Focus",
	"Selected", "Transparent", "Earth", "Blue", "Gold", "Pastel"
]


static func create_button(variant: String, label: String = "", options: Dictionary = {}) -> Button:
	var colors: Dictionary = options.get("colors", {})
	var accent := Color(String(colors.get("accent", "#A58BFF")))
	var text := Color(String(colors.get("text", "#F2F3FC")))
	var surface := Color(String(colors.get("surface", "#222B3B")))
	var base := Color(String(colors.get("background", "#121A29")))
	var stroke := Color(String(colors.get("border", "#6A608F")))
	var button := Button.new()
	button.text = label if not label.is_empty() else variant
	button.tooltip_text = variant + " · native Godot Button preset"
	button.custom_minimum_size = Vector2(105, 39)
	button.focus_mode = Control.FOCUS_ALL
	button.mouse_filter = Control.MOUSE_FILTER_STOP

	var radius := int(options.get("radius", 8))
	var width := 1
	var fill := accent
	var ink := base
	var shadow := 0
	var alpha := 1.0
	match variant:
		"Secondary":
			fill = surface
			ink = text
		"Outline":
			fill = base
			ink = accent
			stroke = accent
			width = 2
		"Ghost", "Transparent":
			fill = surface
			alpha = 0.07 if variant == "Transparent" else 0.28
			ink = text
			width = 0
		"Danger":
			fill = Color("#E0566D")
			ink = Color.WHITE
		"Success":
			fill = Color("#37BA93")
			ink = Color("#071B18")
		"Warning":
			fill = Color("#F4BB63")
			ink = Color("#2F200A")
		"Pill":
			radius = 30
		"Square":
			radius = 0
		"Raised":
			fill = surface.lightened(0.18)
			ink = text
			shadow = 6
		"Soft":
			fill = accent.darkened(0.65)
			ink = accent.lightened(0.17)
			width = 0
		"Glass":
			fill = surface.lightened(0.24)
			alpha = 0.68
			ink = text
			radius = 12
		"Neon":
			fill = base
			stroke = accent
			width = 2
			ink = accent.lightened(0.25)
			shadow = 8
		"Pixel":
			fill = accent.darkened(0.4)
			radius = 0
			width = 2
			ink = text
		"Medieval":
			fill = Color("#4A3B30")
			stroke = Color("#CDA965")
			width = 2
			radius = 2
			ink = Color("#F9E6B7")
			shadow = 3
		"SciFi":
			fill = Color("#133D4B")
			stroke = Color("#65DDF8")
			width = 2
			radius = 1
			ink = Color("#C9F9FF")
		"Holographic":
			fill = Color("#28405C")
			alpha = 0.70
			stroke = Color("#8BC4FE")
			width = 1
			ink = Color("#D8F6FF")
			shadow = 5
		"Icon":
			button.text = "✦"
			radius = 12
			button.custom_minimum_size = Vector2(40, 40)
		"Toggle":
			button.toggle_mode = true
			fill = surface
			ink = text
		"Disabled":
			button.disabled = true
			fill = surface
			ink = text.darkened(0.45)
		"Compact":
			button.custom_minimum_size = Vector2(76, 29)
			fill = surface
			ink = text
			radius = 4
		"Large":
			button.custom_minimum_size = Vector2(150, 53)
			radius = 13
		"Metal":
			fill = Color("#576676")
			stroke = Color("#B0BECB")
			ink = Color.WHITE
			width = 2
			shadow = 4
		"Focus":
			fill = surface
			stroke = accent
			ink = text
			width = 2
		"Selected":
			button.toggle_mode = true
			button.button_pressed = true
			fill = accent.darkened(0.38)
			ink = text
		"Earth":
			fill = Color("#606747")
			ink = Color("#F7F6DC")
		"Blue":
			fill = Color("#477EC8")
			ink = Color("#FFFFFF")
		"Gold":
			fill = Color("#D8AD64")
			ink = Color("#292018")
		"Pastel":
			fill = Color("#EDA9D2")
			ink = Color("#3C2544")
		_:
			pass

	var normal := _box(fill, stroke, radius, width, alpha, shadow, accent)
	var hover := _box(fill.lightened(0.17), accent, radius, maxi(1, width), alpha, shadow + 2, accent)
	var pressed := _box(fill.darkened(0.20), accent, radius, width, alpha, shadow, accent)
	var disabled := _box(surface.darkened(0.24), stroke.darkened(0.35), radius, width, 0.58, 0, accent)
	var focus := _box(Color.TRANSPARENT, accent, radius, 2, 0.0, 0, accent)
	focus.draw_center = false

	button.add_theme_stylebox_override("normal", normal)
	button.add_theme_stylebox_override("hover", hover)
	button.add_theme_stylebox_override("pressed", pressed)
	button.add_theme_stylebox_override("disabled", disabled)
	button.add_theme_stylebox_override("focus", focus)
	button.add_theme_color_override("font_color", ink)
	button.add_theme_color_override("font_hover_color", ink.lightened(0.05))
	button.add_theme_color_override("font_pressed_color", ink)
	button.add_theme_color_override("font_focus_color", ink)
	button.add_theme_color_override("font_disabled_color", ink.darkened(0.4))
	if variant == "Compact":
		button.add_theme_font_size_override("font_size", 10)
	if variant == "Large":
		button.add_theme_font_size_override("font_size", 17)
	return button


static func _box(fill: Color, edge: Color, radius: int, width: int, alpha: float, shadow: int, shadow_color: Color) -> StyleBoxFlat:
	var box := StyleBoxFlat.new()
	box.bg_color = Color(fill.r, fill.g, fill.b, clampf(alpha, 0.0, 1.0))
	box.border_color = edge
	box.set_border_width_all(width)
	box.set_corner_radius_all(maxi(0, radius))
	box.content_margin_left = 12.0
	box.content_margin_right = 12.0
	box.content_margin_top = 7.0
	box.content_margin_bottom = 7.0
	box.anti_aliasing = true
	if shadow > 0:
		box.shadow_color = Color(shadow_color.r, shadow_color.g, shadow_color.b, 0.25)
		box.shadow_size = shadow
		box.shadow_offset = Vector2(0, 2)
	return box
