# 在幂集中取子集，再用有限子集的大小构造自然数集
`imp.universe-closure` · 推出 · strong 边 · 根 `../`

`def.universe` Grothendieck 宇宙 + `def.pair` 有序对 + `def.function` 映射 + `thm.induction` 归纳原理与递推定义 → `prop.universe-closure` 小集合的封闭性

现在设 $A\in U$ 无限。空集是 $A$ 的子集，因而小。从 $n\in U$ 得 $n\cup\{n\}\in U$，归纳得到每个自然数都小。但要把它们收成一个小集合，还需要一个已知是小集合的指标集。

取指标集 $\mathcal P(A)$。对每个有限子集 $B$ 令 $f(B)=\{|B|\}$，对其余子集令 $f(B)=\emptyset$。这些值都属于 $U$。从空集出发，每次都能在 $A$ 中找到一个尚未选入有限子集的元素，否则 $A$ 有限。故对每个 $n$ 都有大小为 $n$ 的子集。于是 $\bigcup_{B\subseteq A} f(B)=\omega$，由取并公理得到 $\omega\in U$。
