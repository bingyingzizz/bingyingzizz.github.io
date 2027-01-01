# Abel 有限分部求和恒等式
`imp.abel-summation` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 → `lem.abel-summation` Abel 求和（分部求和）

**恒等式**：由 $a_k=A_k-A_{k-1}$（$A_0=0$），
$$\sum_{k=1}^{n}a_kb_k=\sum_{k=1}^{n}(A_k-A_{k-1})b_k=\sum_{k=1}^{n}A_kb_k-\sum_{k=1}^{n-1}A_kb_{k+1}=A_nb_n-\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$
