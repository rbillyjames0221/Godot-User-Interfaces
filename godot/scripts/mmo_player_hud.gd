extends PanelContainer
class_name MMOPlayerHUD

## Server-agnostic character status widget.
signal stats_changed(hp: float, mp: float, sp: float)

@export var character_name: String = "Aether Knight"
@export var level: int = 65
@export_range(0.0, 100.0) var hp: float = 86.0
@export_range(0.0, 100.0) var mp: float = 72.0
@export_range(0.0, 100.0) var sp: float = 93.0

var _title: Label
var _bars: Dictionary = {}


func _ready() -> void:
	custom_minimum_size = Vector2(260, 95)
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 10)
	add_child(row)

	var portrait := PanelContainer.new()
	portrait.custom_minimum_size = Vector2(58, 58)
	row.add_child(portrait)
	var portrait_text := Label.new()
	portrait_text.text = "LV\n" + str(level)
	portrait_text.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	portrait_text.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	portrait.add_child(portrait_text)

	var right := VBoxContainer.new()
	right.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	right.add_theme_constant_override("separation", 3)
	row.add_child(right)

	_title = Label.new()
	_title.text = character_name
	right.add_child(_title)
	_make_bar(right, "HP", Color("#E65E78"))
	_make_bar(right, "MP", Color("#5F93EC"))
	_make_bar(right, "SP", Color("#43C399"))
	_refresh()


func _make_bar(parent: VBoxContainer, key: String, color: Color) -> void:
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 5)
	parent.add_child(row)
	var label := Label.new()
	label.text = key
	label.custom_minimum_size.x = 22
	label.add_theme_font_size_override("font_size", 9)
	row.add_child(label)

	var bar := ProgressBar.new()
	bar.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	bar.custom_minimum_size.y = 9
	bar.show_percentage = false
	bar.max_value = 100.0
	var fill := StyleBoxFlat.new()
	fill.bg_color = color
	fill.set_corner_radius_all(4)
	bar.add_theme_stylebox_override("fill", fill)
	var background := StyleBoxFlat.new()
	background.bg_color = Color("#0B1625")
	background.set_corner_radius_all(4)
	bar.add_theme_stylebox_override("background", background)
	row.add_child(bar)
	_bars[key] = bar


func set_stats(new_name: String, new_level: int, health: float, mana: float, stamina: float) -> void:
	character_name = new_name
	level = new_level
	hp = clampf(health, 0.0, 100.0)
	mp = clampf(mana, 0.0, 100.0)
	sp = clampf(stamina, 0.0, 100.0)
	if is_node_ready():
		_refresh()
	stats_changed.emit(hp, mp, sp)


func _refresh() -> void:
	if _title != null:
		_title.text = "%s  ·  Lv. %d" % [character_name, level]
	if _bars.has("HP"):
		(_bars["HP"] as ProgressBar).value = hp
		(_bars["MP"] as ProgressBar).value = mp
		(_bars["SP"] as ProgressBar).value = sp
