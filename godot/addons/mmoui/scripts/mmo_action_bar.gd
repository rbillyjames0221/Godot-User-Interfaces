extends HBoxContainer
class_name MMOActionBar

## Keyboard 1–8, mouse and touch support. Gameplay is attached by the signal.
signal action_triggered(index: int)

const SYMBOLS: Array[String] = ["✦", "⚡", "✹", "❖", "◆", "☄", "✧", "✸"]
var _buttons: Array[Button] = []


func _ready() -> void:
	add_theme_constant_override("separation", 5)
	for i in range(SYMBOLS.size()):
		var slot := Button.new()
		slot.text = "%s\n%d" % [SYMBOLS[i], i + 1]
		slot.custom_minimum_size = Vector2(49, 49)
		slot.tooltip_text = "Skill %d — Keyboard %d" % [i + 1, i + 1]
		slot.focus_mode = Control.FOCUS_ALL
		slot.pressed.connect(_activate.bind(i))
		add_child(slot)
		_buttons.append(slot)


func _unhandled_key_input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo:
		var index := int(event.keycode) - int(KEY_1)
		if index >= 0 and index < _buttons.size():
			_activate(index)
			get_viewport().set_input_as_handled()


func _activate(index: int) -> void:
	if index < 0 or index >= _buttons.size():
		return
	if _buttons[index].disabled:
		return
	action_triggered.emit(index)
	_start_cooldown(_buttons[index], index, 2.4)


func _start_cooldown(button: Button, index: int, seconds: float) -> void:
	button.disabled = true
	button.text = "⌛"
	await get_tree().create_timer(seconds).timeout
	if is_instance_valid(button):
		button.disabled = false
		button.text = "%s\n%d" % [SYMBOLS[index], index + 1]
