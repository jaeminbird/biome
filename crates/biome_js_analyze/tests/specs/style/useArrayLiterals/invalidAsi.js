// should generate diagnostics
const a = foo()
new Array(1, 2).forEach(log)

const b = foo()
Array(3, 4).forEach(log)

foo
// comment
new Array(x, y).map(f)

function nested() {
	foo
	Array(5, 6).forEach(log)
}

foo
new Array(7, 8).forEach(log) // comment

foo;
new Array(9, 10).forEach(log)

{
	new Array(11, 12).forEach(log)
}
