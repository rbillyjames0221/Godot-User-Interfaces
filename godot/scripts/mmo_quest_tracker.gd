extends PanelContainer
class_name MMOQuestTracker

## Read-only quest visualization; feed quest progress from your gameplay adapter.
signal quest_clicked(quest_id: String)

var _rows: VBoxContainer


func _ready() -> void:
	custom_minimum_size = Vector2(235, 154)
	var body := VBoxContainer.new()
	body.add_theme_constant_override("separation", 7)
	add_child(body)

	var title := Label.new()
	title.text = "◇  ACTIVE QUESTS"
	body.add_child(title)
	_rows = VBoxContainer.new()
	_rows.add_theme_constant_override("separation", 8)
	body.add_child(_rows)
	set_quests([
		{"id": "relic", "title": "The Lost Relic", "objective": "Ancient shards 3 / 5"},
		{"id": "king", "title": "A King's Request", "objective": "Return to the sanctuary"},
	])


func set_quests(quests: Array[Dictionary]) -> void:
	if _rows == null:
		return
	for child in _rows.get_children():
		child.queue_free()
	for q: Dictionary in quests:
		var quest_id := String(q.get("id", "quest"))
		var button := Button.new()
		button.text = "◆  " + String(q.get("title", "Quest"))
		button.flat = true
		button.alignment = HORIZONTAL_ALIGNMENT_LEFT
		button.pressed.connect(func(): quest_clicked.emit(quest_id))
		_rows.add_child(button)
		var caption := Label.new()
		caption.text = "    " + String(q.get("objective", ""))
		caption.add_theme_font_size_override("font_size", 10)
		_rows.add_child(caption)
