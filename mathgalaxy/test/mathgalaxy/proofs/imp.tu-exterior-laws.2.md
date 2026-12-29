# 逐项求导并配对混合偏导
`imp.tu-exterior-laws` · 推出 · strong 边 · 根 `../`

`def.exterior-derivative` 外微分（欧氏开集） + `thm.mixed-partials` 混合偏导相等 + `prop.exterior-graded-product` 外积的良定义与分次交换律 → `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律

若 $f\in C^2(U)$，则 $\mathrm d\alpha$ 的系数为 $C^1$，可再用一次坐标公式：
$$\mathrm d^2\alpha=\sum_{i,j}\partial_i\partial_j f\,\mathrm dx^i\wedge\mathrm dx^j\wedge\mathrm dx^I.$$
对角项含重复因子而为零。对 $i\ne j$，由 `thm.mixed-partials`，交换 $i,j$ 不改变系数，而楔积变号，故各项成对抵消。对 $I$ 求和即得一般情形。
