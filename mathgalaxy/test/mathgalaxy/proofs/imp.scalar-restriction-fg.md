# 逐元展开生成元
`imp.scalar-restriction-fg` · 推出 · strong 边 · 根 `../`

`def.finitely-generated-module` 有限生成模 + `def.scalar-restriction` 标量限制 + `def.module` 模 → `prop.scalar-restriction-fg` 标量限制保持有限生成

设 $S=\sum_{i=1}^kf(R)s_i$（$s_i\in S$）、$N=\sum_{j=1}^lSn_j$（$n_j\in N$）。取 $n\in N$，写 $n=\sum_jt_jn_j$，$t_j\in S$；再写 $t_j=\sum_if(r_{ij})s_i$，$r_{ij}\in R$。由 $N$ 是 $S$-模，

$$n=\sum_{i,j}\bigl(f(r_{ij})s_i\bigr)n_j=\sum_{i,j}f(r_{ij})\,(s_in_j)=\sum_{i,j}r_{ij}\cdot(s_in_j),$$

最后一个等号的作用是 $f_*N$ 的 $R$-作用。所以 $kl$ 个元素 $s_in_j$ 生成 $f_*N$ 作为 $R$-模。∎
