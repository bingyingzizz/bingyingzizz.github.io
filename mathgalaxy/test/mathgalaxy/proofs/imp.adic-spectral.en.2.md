# imp.adic-spectral · implication · draft translation

Encode equivalence classes of valuations as relations in $\{0,1\}^{A\times A}$, denoted $a\preceq b$, meaning $|a|\le|b|$. The image consists precisely of relations satisfying the following conditions. Each relation is a total preorder with $0$ least and $0\prec1$; if $c\preceq0$, then for every $a$ we have $ac\preceq0$; if $c\succ0$, then $ac\preceq bc\iff a\preceq b$; if $a\preceq b$, then $a+b\preceq b$; and every element of $A^+$ is at most $1$. Indeed, quotient the elements strictly greater than zero by equality of comparison in both directions. By cancellation, a product of two such elements is again strictly greater than zero, and changing representatives does not change the product class. Multiplication defines a total

> continued in proofs/imp.adic-spectral.en.3.md
