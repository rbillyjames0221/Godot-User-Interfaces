extends Control
class_name MMOMinimap

## Original, engine-drawn compass/minimap placeholder.
## Replace its markers with actual map coordinates from a world-to-map adapter.
@export var map_color: Color = Color("#193F46")
@export var border_color: Color = Color("#A58BFF")
@export var player_color: Color = Color("#FFE7B0")
@export var heading: float = 0.0:
	set(value):
		heading = value
		queue_redraw()


func _ready() -> void:
	custom_minimum_size = Vector2(144, 144)
	mouse_filter = Control.MOUSE_FILTER_STOP
	tooltip_text = "Minimap · Whispering Valley"


func _draw() -> void:
	var center := size * 0.5
	var radius := minf(size.x, size.y) * 0.46
	draw_circle(center, radius, map_color)
	draw_circle(center, radius * 0.72, map_color.lightened(0.08))
	draw_arc(center, radius, 0.0, TAU, 72, border_color, 2.5, true)
	draw_arc(center, radius * 0.55, 0.0, TAU, 72, Color("#658A98"), 1.0, true)
	draw_line(center + Vector2(-radius, 0), center + Vector2(radius, 0), Color("#658A9860"), 1)
	draw_line(center + Vector2(0, -radius), center + Vector2(0, radius), Color("#658A9860"), 1)
	for marker: Vector2 in [Vector2(-28, -15), Vector2(29, -21), Vector2(22, 29)]:
		draw_circle(center + marker * (radius / 65.0), 3.4, border_color)
	var tip := center + Vector2(0, -11).rotated(heading)
	var left := center + Vector2(-6, 8).rotated(heading)
	var right := center + Vector2(6, 8).rotated(heading)
	draw_colored_polygon(PackedVector2Array([tip, left, right]), player_color)
