## How to run
1. Download or clone the repository
2. Open `index.html` in any browser (WebStorm: right click on the file => Open in => Browser).
3. Enter a value in a field and press the button next to it



## Task 1: Make up an algorithm
1. If the entered number is greater than 7, then print “Hello”
2. If the entered name matches “John”, then output “Hello, John”, if not, then output "There is no such name"
3. There is a numeric array at the input, it is necessary to output array elements that are multiples of 3

## Task 2: Bracket sequence `[((())()(())]]`
Is it correct? No.

Why? There are 6 opening `(` but only 5 closing `)`, so one `(` is never closed. Also the first `]` appears while the last opened bracket is `(`, not `[`, and the second `]` has no matching `[`.

How to fix? Replace the first `]` with `)`: `[((())()(()))]`.