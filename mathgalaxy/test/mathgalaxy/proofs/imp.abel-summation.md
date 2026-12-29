# Abel 分部求和与 Dirichlet 判别法
`imp.abel-summation` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `thm.cauchy-criterion-series` 级数的 Cauchy 准则 → `lem.abel-summation` Abel 求和（分部求和）

**恒等式**：由 $a_k=A_k-A_{k-1}$（$A_0=0$），
$$\sum_{k=1}^{n}a_kb_k=\sum_{k=1}^{n}(A_k-A_{k-1})b_k=\sum_{k=1}^{n}A_kb_k-\sum_{k=1}^{n-1}A_kb_{k+1}=A_nb_n-\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$
**Dirichlet 判别法**：设 $|A_n|\le M$、$b_n\downarrow0$。对 $n>m$，把 $a_k=A_k-A_{k-1}$ 代入块和：$\sum_{k=m+1}^{n}a_kb_k=\sum_{k=m+1}^{n}A_kb_k-\sum_{k=m}^{n-1}A_kb_{k+1}$，首项 $A_nb_n$、末项 $A_mb_{m+1}$ 单独写出，
$$\sum_{k=m+1}^{n}a_kb_k=A_nb_n-A_mb_{m+1}+\sum_{k=m+1}^{n-1}A_k(b_k-b_{k+1}),$$
故


> 续见 proofs/imp.abel-summation.2.md
