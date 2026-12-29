# 在幂集中取子集，再用有限子集的大小构造自然数集
`imp.universe-closure` · 推出 · strong 边 · 根 `../`

`def.universe` Grothendieck 宇宙 + `def.pair` 有序对 + `def.function` 映射 + `thm.induction` 归纳原理与递推定义 → `prop.universe-closure` 小集合的封闭性

若 $B\subseteq X$，则 $B\in\mathcal P(X)\in U$，由传递性 $B\in U$。对 $X,X$ 配对得到 $\{X\}$，再对 $\{X\}$ 和 $\{X,Y\}$ 配对就得到 `def.pair` 中的 $(X,Y)$。以 $\{X,Y\}$ 为指标集，令每个指标对应它自身，按宇宙的取并公理得到 $X\cup Y\in U$。

令 $D=X\cup Y$。若 $x\in X,y\in Y$，则 $\{x\},\{x,y\}\subseteq D$，故 $(x,y)\in\mathcal P(\mathcal P(D))$。因此整个笛卡尔积是这个小集合的子集，仍小。按 `def.function`，函数由它的图像给出，所以 $Y^X\subseteq\mathcal P(X\times Y)$，同样小。

> 续见 proofs/imp.universe-closure.2.md
