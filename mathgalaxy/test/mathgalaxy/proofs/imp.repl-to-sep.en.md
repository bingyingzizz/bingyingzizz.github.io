# imp.repl-to-sep · implication (derived) · draft translation

ax.repl ⇒ ax.sep

Take the image of the partial identity relation $x=y\wedge\varphi(x,p)$

Let $\varphi (x, p)$ be a formula in which $A,B,y,z$ do not occur. Take the formula

$$\psi(x, y, p) :\equiv  ( x = y \wedge  \varphi(x, p) )$$

If both $\psi(x,y,p)$ and $\psi(x,z,p)$ hold, then $y=x=z$, so the single-valuedness condition holds. For any set $A$ the partial-function form of `ax.repl` yields a set $B$ such that for every $y$,

$$\begin{aligned}
y\in B&\iff\exists x\in A\,( x=y\wedge\varphi(x,p) )\\
&\iff y\in A\wedge\varphi(y,p).
\end{aligned}$$

> continued in proofs/imp.repl-to-sep.en.2.md
