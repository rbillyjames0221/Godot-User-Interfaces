extends Button
class_name MMOItemSlot

## Godot native inventory slot drag-and-drop. Emits an intent, never adjusts server state.
signal item_dropped(source_index: int, target_index: int)
signal item_inspected(index: int, item_data: Dictionary)

var slot_index: int = -1
var item_data: Dictionary = {}


func _ready() -> void:
	custom_minimum_size = Vector2(46, 46)
	focus_mode = Control.FOCUS_ALL
	pressed.connect(_on_pressed)
	refresh()


func set_item(data: Dictionary) -> void:
	item_data = data.duplicate(true)
	if is_node_ready():
		refresh()


func refresh() -> void:
	text = str(item_data.get("symbol", ""))
	tooltip_text = str(item_data.get("name", "Empty slot"))
	if not item_data.is_empty():
		tooltip_text += "\nDrag to another slot"
		var label := str(item_data.get("count", 1))
		if int(item_data.get("count", 1)) > 1:
			tooltip_text += "\nStack: " + label


func _on_pressed() -> void:
	item_inspected.emit(slot_index, item_data)


func _get_drag_data(_position: Vector2) -> Variant:
	if item_data.is_empty():
		return null
	var drag_icon := Label.new()
	drag_icon.text = str(item_data.get("symbol", "◆"))
	drag_icon.add_theme_font_size_override("font_size", 24)
	set_drag_preview(drag_icon)
	return {"from_index": slot_index}


func _can_drop_data(_position: Vector2, data: Variant) -> bool:
	return data is Dictionary and data.has("from_index") and int(data["from_index"]) != slot_index


func _drop_data(_position: Vector2, data: Variant) -> void:
	if _can_drop_data(_position, data):
		item_dropped.emit(int(data["from_index"]), slot_index)
