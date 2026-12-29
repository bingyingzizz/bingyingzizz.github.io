# Structural induction on terms and formulas　`prop.formula-induction`
English entry · root `../`
[in graph](../#n=prop.formula-induction)　·　[Chinese page (authoritative)](./prop.formula-induction.md)

## Statement · **draft**
**Induction on terms.** Suppose property $P$ holds for each variable and constant, and for each $n$-ary function symbol $f$, having $P$ for all $t_1,\ldots,t_n$ implies that $f(t_1,\ldots,t_n)$ has $P$. Then every term has $P$. When $n=0$ this condition says $f()$ has $P$.

**Induction on formulas.** Suppose property $P$ holds for every atomic formula, and if $\varphi$ and $\psi$ both have $P$, then $\neg\varphi$, $(\varphi\wedge\psi)$ and each $\forall x\,\varphi$ have $P$. Then every first-order formula has $P$.

## Incoming relations and proofs

> continued in nodes/prop.formula-induction.en.3.md
