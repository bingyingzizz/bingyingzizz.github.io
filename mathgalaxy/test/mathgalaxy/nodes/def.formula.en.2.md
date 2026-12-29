# well-formed formula　`def.formula`
English entry · root `../`
[in graph](../#n=def.formula)　·　[Chinese page (authoritative)](./def.formula.md)

## Statement · **draft**
In a first-order language $\mathcal L$ with equality, **formulas** are expressions generated in finitely many steps by the following rules.
$$\begin{aligned}
\varphi::={}&s=t\mid R(t_1,\ldots,t_n)\\
&\mid\neg\varphi\mid(\varphi\wedge\psi)\mid\forall x\,\varphi.
\end{aligned}$$
Here $s,t,t_i$ are terms, $R$ is an $n$-ary relation symbol, and $x$ is a variable. The first two forms are atomic formulas. When $n=0$ the second is written $R()$.

Formulas are symbol strings; two formulas differing only in names of bound variables are still different formulas.

> continued in nodes/def.formula.en.3.md
