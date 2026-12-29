# 分别按列与按行过滤总复形
`imp-link.filt-bicss` · 推出 · strong 边 · 根 `../`

`def.bicomplex` 双复形 + `thm.filtered-complex-spectral` 过滤复形给出谱序列 + `prop.filtered-complex-exact-couple` 过滤复形给出正合偶 + `prop.filtered-complex-spectral-natural` 过滤复形谱序列的自然性 + `def.total-complex` 总复形 → `prop.bicomplex-spectral` 双复形给出谱序列

记 $D$ 为 `def.total-complex` 中总复形的微分。交换关系保证带符号的两个交叉项抵消，故 $D^2=0$。

**按列过滤。** 取 $F^p\operatorname{Tot}^nK=\bigoplus_{i+j=n,\ i\ge p}K^{i,j}$，微分保持此递降过滤。固定 $n$ 时，$p\le a$ 给出全项，$p>n-b$ 给出零，故由 `thm.filtered-complex-spectral` 得收敛谱序列。相伴分次在总次数 $p+q$ 只剩 $K^{p,q}$，其微分为 $(-1)^p d'$，故第一页为竖直上同调。

> 续见 proofs/imp-link.filt-bicss.2.md
