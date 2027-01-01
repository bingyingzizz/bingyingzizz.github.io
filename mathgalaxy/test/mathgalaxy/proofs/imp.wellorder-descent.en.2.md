# imp.wellorder-descent · implication · draft translation

Conversely, suppose a totally ordered set has a nonempty subset $A$ without a least element. No $x\in A$ is a least element, so there is $y\in A$ not satisfying $x\preceq y$. Totality gives $y\prec x$. On $A$ take the relation $xRy\iff y\prec x$; then each element has an $R$-successor. Choose any $x_0\in A$. By `def.dependent-choice`, there exists a sequence $(x_n)$ satisfying $x_n R x_{n+1}$, that is, $x_{n+1}\prec x_n$. This is an infinite strictly decreasing sequence, a contradiction.

[Chinese original](./imp.wellorder-descent.md)
