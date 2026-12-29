# 逐项求导并配对混合偏导
`imp.tu-exterior-laws` · 推出 · strong 边 · 根 `../`

`def.exterior-derivative` 外微分（欧氏开集） + `thm.mixed-partials` 混合偏导相等 + `prop.exterior-graded-product` 外积的良定义与分次交换律 → `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律

实线性来自偏导数的实线性。由双线性，只需取 $\alpha=f\,\mathrm dx^I$ 和 $\beta=g\,\mathrm dx^J$，其中 $|I|=k$。坐标微分的楔积按固定符号重排，有重复指标时为零。因此对 $C^1$ 系数有
$$\begin{aligned}
\mathrm d(\alpha\wedge\beta)
&=(g\,\mathrm df+f\,\mathrm dg)\wedge\mathrm dx^I\wedge\mathrm dx^J\\
&=\mathrm d\alpha\wedge\beta+(-1)^k\alpha\wedge\mathrm d\beta.
\end{aligned}$$
第二项中把 $\mathrm dg$ 移到 $\mathrm dx^I$ 之后，按 `prop.exterior-graded-product` 得到符号 $(-1)^k$。

> 续见 proofs/imp.tu-exterior-laws.2.md
