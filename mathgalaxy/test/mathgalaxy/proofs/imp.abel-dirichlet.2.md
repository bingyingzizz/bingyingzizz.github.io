# 先化至递减趋零，再分离单调因子的极限
`imp.abel-dirichlet` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） + `thm.monotone-convergence` 单调有界定理 + `thm.series-linearity` 收敛级数的线性组合 + `thm.cauchy-criterion-series` 级数的 Cauchy 准则 → `thm.abel-dirichlet-series` Abel–Dirichlet 判别法

**Dirichlet 判别法。** 对 $b_n$ 单调不增且趋于零的情形，直接应用 `lem.abel-summation` 的有限恒等式估计尾和。设 $|A_n|\le M$、$b_n\downarrow0$。对 $n>m$，把 $a_k=A_k-A_{k-1}$ 代入块和：$\sum_{k=m+1}^{n}a_kb_k=\sum_{k=m+1}^{n}A_kb_k-\sum_{k=m}^{n-1}A_kb_{k+1}$，首项 $A_nb_n$、末项 $A_mb_{m+1}$ 单独写出，
$$\sum_{k=m+1}^{n}a_kb_k=A_nb_n-A_mb_{m+1}+\sum_{k=m+1}^{n-1}A_k(b_k-b_{k+1}),$$
故
$$\Bigl|\sum_{k=m+1}^{n}a_kb_k\Bigr|\le M\Bigl(b_n+b_{m+1}+\sum_{k=m+1}^{n-1}(b_k-b_{k+1})\Bigr)=2Mb_{m+1}\to0\qquad(m\to\infty).$$
由 Cauch

> 续见 proofs/imp.abel-dirichlet.3.md
