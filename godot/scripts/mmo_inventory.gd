extends PanelContainer
class_name MMOInventory

## Self-contained native inventory demo. The move signal is a REQUEST; the server
## remains authoritative when integrating into a real MMORPG.
signal item_moved(from_index: int, to_index: int)
signal item_selected(slot_index: int, item_data: Dictionary)

const SlotScript = preload("res://addons/mmoui/scripts/mmo_item_slot.gd")
@export_range(3, 10) var columns: int = 6
@export_range(6, 120) var capacity: int = 30

var _slots: Array[Button] = []
var _items: Array[Dictionary] = []


func _ready() -> void:
	custom_minimum_size = Vector2(340, 324)
	var outer := VBoxContainer.new()
	outer.add_theme_constant_override("separation", 8)
	add_child(outer)
	var heading := Label.new()
	heading.text = "✦  INVENTORY  ·  BAG 1 / 4"
	outer.add_child(heading)

	var grid := GridContainer.new()
	grid.columns = columns
	grid.add_theme_constant_override("h_separation", 5)
	grid.add_theme_constant_override("v_separation", 5)
	outer.add_child(grid)

	_items.resize(capacity)
	for i in range(capacity):
		_items[i] = {}
		var slot = SlotScript.new()
		slot.slot_index = i
		slot.item_dropped.connect(_on_item_dropped)
		slot.item_inspected.connect(_on_item_inspected)
		grid.add_child(slot)
		_slots.append(slot)

	var hint := Label.new()
	hint.text = "Drag to reorder · Tap to inspect"
	hint.add_theme_font_size_override("font_size", 10)
	outer.add_child(hint)
	seed_demo_items()


func seed_demo_items() -> void:
	var examples: Array[Dictionary] = [
		{"symbol": "⚔", "name": "Mythic Blade", "count": 1},
		{"symbol": "✦", "name": "Arcane Shard", "count": 12},
		{"symbol": "◆", "name": "Crystal Ore", "count": 5},
		{"symbol": "✚", "name": "Healing Potion", "count": 20},
		{"symbol": "✧", "name": "Star Fragment", "count": 2},
		{"symbol": "♜", "name": "Guardian Armor", "count": 1},
		{"symbol": "✹", "name": "Sunstone", "count": 3},
		{"symbol": "❖", "name": "Aether Sigil", "count": 1}
	]
	for i in range(mini(capacity, examples.size())):
		_items[i] = examples[i].duplicate(true)
	_update_slots()


func set_inventory(entries: Array[Dictionary]) -> void:
	for i in range(capacity):
		_items[i] = entries[i].duplicate(true) if i < entries.size() else {}
	_update_slots()


func _update_slots() -> void:
	for i in range(mini(_slots.size(), _items.size())):
		_slots[i].set_item(_items[i])


func _on_item_dropped(from_index: int, to_index: int) -> void:
	if from_index < 0 or to_index < 0:
		return
	if from_index >= _items.size() or to_index >= _items.size():
		return
	var previous: Dictionary = _items[to_index].duplicate(true)
	_items[to_index] = _items[from_index].duplicate(true)
	_items[from_index] = previous
	_update_slots()
	item_moved.emit(from_index, to_index)


func _on_item_inspected(index: int, data: Dictionary) -> void:
	item_selected.emit(index, data)
