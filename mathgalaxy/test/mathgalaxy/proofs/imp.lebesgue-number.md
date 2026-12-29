# 把半径减半后取有限子覆盖
`imp.lebesgue-number` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.lebesgue-number` Lebesgue 数 + `def.metric-space` 距离空间 → `lem.lebesgue-number` Lebesgue 数引理

若 $X$ 为空，任取正数即可。否则考虑所有满足 $r>0$ 且 $B(x,2r)$ 包含在某个覆盖成员中的球 $B(x,r)$。由开性，每点都是某个这样的球的中心。紧性给出有限子覆盖 $B(x_i,r_i)$，令 $\lambda=\min_i r_i>0$。

若 $A$ 非空且 $\operatorname{diam}A<\lambda$，取 $a\in A$，选 $i$ 使 $a\in B(x_i,r_i)$。对每个 $y\in A$ 都有
$$d(y,x_i)\le d(y,a)+d(a,x_i)<\lambda+r_i\le 2r_i.$$
故整个 $A$ 都在同一球 $B(x_i,2r_i)$ 内，从而含于某个覆盖成员。
