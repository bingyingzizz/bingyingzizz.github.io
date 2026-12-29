# 将同伦类函子经局部化分解
`imp.hom-k-eq-hom-d` · 推出 · strong 边 · 根 `../`

`def.derived-category` 导出范畴 + `prop.localization-paths` 小范畴的局部化存在 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.localization` 范畴的局部化 → `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom

由`prop.quasi-iso-precompose-injective`，固定下有界逐项内射复形 $I$ 后，沿任意拟同构预合成都在以 $I$ 为目标的同伦类之间给出双射。这正是`def.localization`的分解条件。 反变函子 $H=\operatorname{Hom}_{\mathbf K}(-,I)$ 遂经局部化 $Q$ 分解为 $\bar H$。对 $u:QK\to QI$ 取 $\bar H(u)(1_I)$，显然是比较映射的左逆。它也是右逆，因为比较映射对原箭头自然，因两侧都将拟同构变成双射，对其形式逆也自然，由 `prop.localization-paths`，每个 $u$ 都是这样的有限复合，故对 $u$ 自然。于是所得同伦类经比较映射送到 $1_{QI}u=u$。在反范畴中同时反转次数，投射变

> 续见 proofs/imp.hom-k-eq-hom-d.2.md
