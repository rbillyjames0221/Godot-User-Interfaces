extends PanelContainer
class_name MMOChat

## Local chat visualization. Production games must validate/rate-limit chat server side.
signal message_submitted(message: String)

var _history: RichTextLabel
var _input: LineEdit


func _ready() -> void:
	custom_minimum_size = Vector2(280, 175)
	var body := VBoxContainer.new()
	add_child(body)
	var title := Label.new()
	title.text = "✦  WORLD CHAT"
	body.add_child(title)
	_history = RichTextLabel.new()
	_history.bbcode_enabled = false
	_history.scroll_following = true
	_history.custom_minimum_size = Vector2(260, 86)
	_history.size_flags_vertical = Control.SIZE_EXPAND_FILL
	body.add_child(_history)
	_input = LineEdit.new()
	_input.placeholder_text = "Say something... (Enter)"
	_input.text_submitted.connect(_on_submit)
	body.add_child(_input)
	add_message("[Guild] Ready for the raid?")
	add_message("[Party] Meet at north gate")
	add_message("[You] Let's go!")


func add_message(message: String) -> void:
	if _history == null:
		return
	_history.add_text(message + "\n")


func _on_submit(message: String) -> void:
	var cleaned := message.strip_edges().substr(0, 240)
	if cleaned.is_empty():
		return
	_input.clear()
	add_message("[You] " + cleaned)
	message_submitted.emit(cleaned)
