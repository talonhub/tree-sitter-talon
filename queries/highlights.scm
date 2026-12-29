(comment) @comment
[(integer) (float)] @number
[(string) (implicit_string)] @string
(string_escape_sequence) @escape

; Context headers, spoken rule names, references and Talonscript calls.
(match left: (identifier) @property)
(match_modifier) @keyword
(word) @string.special
(capture capture_name: (identifier) @variable.parameter)
(list list_name: (identifier) @variable)
(action action_name: (identifier) @function)
(assignment_statement left: (identifier) @variable)
(variable) @variable

; A pipe is an operator only in a choice, not in text or a comment.
(choice "|" @operator)
[(operator) (start_anchor) (end_anchor)] @operator
(repeat "*" @operator)
(repeat1 "+" @operator)

["(" ")" "[" "]" "{" "}"] @punctuation.bracket
[":" ","] @punctuation.delimiter
