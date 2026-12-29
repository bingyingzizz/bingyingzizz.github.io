# Unique readability and recursive definition on formulas　`lem.unique-readability`
English entry · root `../`
[in graph](../#n=lem.unique-readability)　·　[Chinese page (authoritative)](./lem.unique-readability.md)

**Recursive definition.** Let $X$ be a set. Assign each atomic formula a value in $X$ and give maps $N:X\to X$, $C:X\times X\to X$ and a map $Q_x:X\to X$ for each variable $x$. There exists a unique map $F$ sending each formula to an element of $X$, agreeing with the specified atomic values and satisfying
$$\begin{aligned}
F(\neg\varphi)&=N(F(\varphi)),\\
F((\varphi\wedge\psi))&=C(F(\varphi),F(\psi)),\\
F(\forall x\,\varphi)&=Q_x(F(\varphi)).
\end{aligned}$$
The analogous result holds for terms: assign values to variables and constants, and give a map $G_f:X^n\to X$ for eac

> continued in nodes/lem.unique-readability.en.4.md
