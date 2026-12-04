extends RefCounted
class_name MMOThemeFactory

## Native StyleBoxFlat/Theme generator used by the demo and downloadable source.
## Color tokens are data; no untrusted GDScript is executed from a theme.

static func _color(values: Dictionary, key: String, fallback: String) -> Color:
	return Color(String(values.get(key, fallback)))


static func _box(fill: Color, edge: Color, radius: int, width: int) -> StyleBoxFlat:
	var result := StyleBoxFlat.new()
	result.bg_color = fill
	result.border_color = edge
	result.set_corner_radius_all(maxi(0, radius))
	result.set_border_width_all(maxi(0, width))
	result.content_margin_left = 10.0
	result.content_margin_right = 10.0
	result.content_margin_top = 7.0
	result.content_margin_bottom = 7.0
	return result


static func from_tokens(config: Dictionary) -> Theme:
	var colors: Dictionary = config.get("colors", {})
	var shape: Dictionary = config.get("shape", {})
	var radius := int(shape.get("button_radius", 8))
	var width := int(shape.get("border_width", 1))
	var bg := _color(colors, "background", "#121A29")
	var surface := _color(colors, "surface", "#222B3B")
	var accent := _color(colors, "accent", "#A58BFF")
	var text := _color(colors, "text", "#F2F3FC")
	var edge := _color(colors, "border", "#68608F")
	var opacity := clampf(float(shape.get("panel_opacity", 0.88)), 0.15, 1.0)
	var panel_surface := Color(surface.r, surface.g, surface.b, opacity)
	var result := Theme.new()

	result.set_stylebox("panel", "PanelContainer", _box(panel_surface, edge, radius, width))
	result.set_stylebox("panel", "Panel", _box(panel_surface, edge, radius, width))
	result.set_stylebox("normal", "Button", _box(surface, edge, radius, width))
	result.set_stylebox("hover", "Button", _box(surface.lerp(accent, 0.20), accent, radius, width))
	result.set_stylebox("pressed", "Button", _box(surface.lerp(accent, 0.40), accent, radius, width))
	result.set_stylebox("disabled", "Button", _box(bg, edge.darkened(0.4), radius, width))
	var focus_box := _box(Color.TRANSPARENT, accent, radius, 2)
	focus_box.draw_center = false
	result.set_stylebox("focus", "Button", focus_box)
	for state: String in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color"]:
		result.set_color(state, "Button", text)
	result.set_color("font_disabled_color", "Button", text.darkened(0.35))
	result.set_color("font_color", "Label", text)
	result.set_color("default_color", "RichTextLabel", text)
	result.set_type_variation("MMOPrimaryButton", "Button")
	result.set_stylebox("normal", "MMOPrimaryButton", _box(accent, accent, radius, 0))
	result.set_stylebox("hover", "MMOPrimaryButton", _box(accent.lightened(0.16), accent, radius, 0))
	result.set_stylebox("pressed", "MMOPrimaryButton", _box(accent.darkened(0.2), accent, radius, 0))
	result.set_color("font_color", "MMOPrimaryButton", bg)
	result.set_color("font_hover_color", "MMOPrimaryButton", bg)
	result.set_color("font_pressed_color", "MMOPrimaryButton", bg)
	return result


static func load_config(path: String) -> Dictionary:
	if not FileAccess.file_exists(path):
		push_warning("No theme token configuration found at " + path)
		return {}
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return {}
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if typeof(parsed) == TYPE_DICTIONARY:
		return parsed as Dictionary
	push_warning("Theme configuration is not a JSON object")
	return {}


static func load_theme(path: String) -> Theme:
	return from_tokens(load_config(path))
