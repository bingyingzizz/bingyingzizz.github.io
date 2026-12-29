# 在稳定像上可逆，在稳定核上幂零
`imp.fitting` · 推出 · strong 边 · 根 `../`

`thm.rank-nullity` 秩-零化度定理 + `cor.linear-full-rank` 秩与单满射判据 → `prop.fitting-decomposition` Fitting 分解

像 $\operatorname{im}f^k$ 递减，核 $\ker f^k$ 递增。维数有限，两列维数最终不变；有包含关系且等维的子空间相等。取 $n\ge1$ 使两列从第 $n$ 项起都稳定，记 $U=\operatorname{im}f^n$、$K=\ker f^n$。由于两列已经稳定，$U$ 就是所有像的交，$K$ 就是所有核的并。记号中的 $\infty$ 仅表示稳定值。因为 $f^n(av)=af^n(v)$，两者都是子表示。

> 续见 proofs/imp.fitting.2.md
