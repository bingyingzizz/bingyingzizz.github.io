# 用转移矩阵的行列式符号识别定向障碍
`imp.orientable-iff-w1` · 推出 · strong 边 · 根 `../`

`def.stiefel-whitney-class` Stiefel–Whitney 类 + `def.transition-function` 转移函数 + `def.structure-group` 结构群 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.volume-form-orientation` 体积与定向 → `prop.orientable-iff-w1` 定向与 w1 消失

行列式符号按乘法复合，给出双覆盖类 $a(E)$，对拉回自然，对直和相加。先在线丛上比较。引用实线丛由 $\mathbb RP^\infty$ 上典范线丛分类及实射影空间的模二上同调计算。限制到 $\mathbb RP^1$ 诱导一次上同调同构。在这条圆周上，典范线的单位向量沿半周转回同一条线时变号，故双覆盖非平凡。由归一化，它的类等于 $w_1$。因此两类在普遍线丛上相同，再由自然性在线丛上均相同。

> 续见 proofs/imp.orientable-iff-w1.2.md
