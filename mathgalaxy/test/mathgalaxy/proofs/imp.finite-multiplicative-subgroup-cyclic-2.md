# 补充证明：由有限阿贝尔群的分解控制指数
`imp.finite-multiplicative-subgroup-cyclic-2` · 推出 · strong 边 · 根 `../`

`prop.finite-abelian-cyclic-factors` 有限阿贝尔群的循环分解 + `prop.root-bound` 根的个数不超过次数 → `thm.finite-multiplicative-subgroup-cyclic` 域的乘法群的有限子群是循环群

乘法交换，故 $G$ 是有限阿贝尔群。由有限阿贝尔群的循环分解，有
$$G\cong\prod_{j=1}^r\mathbb Z/d_j\mathbb Z,\qquad 1<d_1\mid\cdots\mid d_r.$$
若 $r=0$，则 $G$ 平凡。否则每个元素都满足 $g^{d_r}=1$。由多项式根数上界，域上非零多项式 $X^{d_r}-1$ 至多有 $d_r$ 个根，故 $\prod_j d_j=|G|\le d_r$。这迫使 $r=1$，所以 $G$ 循环。∎
