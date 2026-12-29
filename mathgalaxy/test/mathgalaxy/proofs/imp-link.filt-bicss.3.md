# 分别按列与按行过滤总复形
`imp-link.filt-bicss` · 推出 · strong 边 · 根 `../`

`def.bicomplex` 双复形 + `thm.filtered-complex-spectral` 过滤复形给出谱序列 + `prop.filtered-complex-exact-couple` 过滤复形给出正合偶 + `prop.filtered-complex-spectral-natural` 过滤复形谱序列的自然性 + `def.total-complex` 总复形 → `prop.bicomplex-spectral` 双复形给出谱序列

**按行过滤。** 转置双复形 $L^{p,q}=K^{q,p}$ 的水平微分为 $d'$，竖直微分为 $d$，且 $p<b$ 或 $q<a$ 时为零。设 $\theta$ 在 $K^{p,q}$ 上乘以 $(-1)^{pq}$。对 $x\in K^{p,q}$，
$$\theta(Dx)=(-1)^{(p+1)q}dx+(-1)^p(-1)^{p(q+1)}d'x=(-1)^{pq}\bigl(d'x+(-1)^q dx\bigr).$$
$x$ 在 $L$ 中位于第 $q$ 列，故右端正是 $\operatorname{Tot}L$ 的微分作用于 $\theta x$。因此 $\theta:\operatorname{Tot}K\to\operatorname{Tot}L$ 是复形同构。对 $L$ 应用已证部分，就得到第二条谱序列。

> 续见 proofs/imp-link.filt-bicss.4.md
