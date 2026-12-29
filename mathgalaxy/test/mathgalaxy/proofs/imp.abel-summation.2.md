# Abel 分部求和与 Dirichlet 判别法
`imp.abel-summation` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `thm.cauchy-criterion-series` 级数的 Cauchy 准则 → `lem.abel-summation` Abel 求和（分部求和）

$$\Bigl|\sum_{k=m+1}^{n}a_kb_k\Bigr|\le M\Bigl(b_n+b_{m+1}+\sum_{k=m+1}^{n-1}(b_k-b_{k+1})\Bigr)=2Mb_{m+1}\to0\qquad(m\to\infty).$$
由 Cauchy 准则（`thm.cauchy-criterion-series`）得 $\sum a_nb_n$ 收敛。$\blacksquare$
