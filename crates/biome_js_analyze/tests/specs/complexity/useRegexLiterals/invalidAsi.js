// should generate diagnostics
const a = foo()
new RegExp("ab").test(s)

const b = foo()
RegExp("cd", "g").exec(s)

foo
// comment
new RegExp("ef").test(s)

function nested() {
	foo
	new RegExp("gh").test(s)
}

foo
new RegExp("ij").test(s) // comment

foo;
new RegExp("kl").test(s)

{
	new RegExp("mn").test(s)
}
