# 归纳证明每个自然数是序数，再比较极限序数与归纳集
`imp.nat-well-order` · 推出 · strong 边 · 根 `../`

`thm.omega` 自然数集存在 + `thm.induction` 归纳原理与递推定义 + `def.ordinal` 序数 + `thm.ordinal-trichotomy` 序数可比 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 → `prop.nat-well-order` 自然数的良序性

**每个自然数是序数。** 对 $n$ 归纳，证明 $n$ 是序数且 $n\subseteq\omega$。空集满足这两条。设 $n$ 满足，则 $S(n)=n\cup\{n\}\subseteq\omega$。$S(n)$ 的元素或属于 $n$，或就是 $n$，两种情形都是 $S(n)$ 的子集，所以 $S(n)$ 是传递集。

再看 $S(n)$ 上的隶属关系。$n$ 的元素都属于 $n$，而 $n\notin n$，否则 $n$ 作为自身的元素会违反 $n$ 上隶属关系的非自反性。所以 $S(n)$ 的次序是在 $n$ 的良序末尾添上 $n$。设 $A\subseteq S(n)$ 非空。若 $A\cap n\ne\emptyset$，它在 $n$ 中的最小元也是 $A$ 的最小元，否则 $A=\{n\}$。因此 $S(n)$ 仍是序数。

> 续见 proofs/imp.nat-well-order.2.md
