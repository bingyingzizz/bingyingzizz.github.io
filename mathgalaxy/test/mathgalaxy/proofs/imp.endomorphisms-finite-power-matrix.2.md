# 用嵌入与投射写出矩阵元
`imp.endomorphisms-finite-power-matrix` · 推出 · strong 边 · 根 `../`

`def.module-hom` 模同态 + `def.module-constructions` 模的直积、直和与标量限制 + `def.matrix-operations` 矩阵的加法与乘法 → `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环

对 $f\in\operatorname{End}_R(V^n)$ 令 $f_{ij}=p_ife_j\in D$。映射 $f\mapsto(f_{ij})$ 可加，逆映射为 $(g_{ij})\mapsto\sum_{i,j}e_ig_{ij}p_j$。又
$$p_ifge_j=\sum_k(p_ife_k)(p_kge_j),$$
右端正是矩阵乘积的第 $(i,j)$ 个元素，故该映射保持乘法。$V^n$ 的恒等映射对应对角元为 $\mathrm{id}_V$、其余元素为零的矩阵，故单位元也被保持。 ∎

> 所证结论：设 $R$ 是含幺环，$V$ 是左 $R$-模，$n\ge1$。映射 $f\mapsto(p_i f e_j)$ 是从 $\operatorname{End}_R(V^n)$ 到 $M_n(D)$ 的环同构，其中 $D=\operatorname{End}_R(V)$ 以复合为乘法。
