# Borel 代表元、Tonelli 与逐点零集不变性
`imp.convolution-l1-well-defined` · 推出 · strong 边 · 根 `../`

`def.convolution-pointwise` 函数的点态卷积 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `prop.completion-measurable-function` 完备化后可改在零集上 + `cor.borel-product` 可数积的 Borel 代数 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.convolution-l1-well-defined` L¹ 卷积的几乎处处存在性与范数估计

由 `prop.completion-measurable-function` 为两个等价类选 Borel 可测的有限值代表元。函数 $(x,t)\mapsto |f(t)g(x-t)|$ 非负且 Borel 可测，因为坐标映射与差映射连续，而乘法及绝对值连续。由 `cor.borel-product`，它在实轴的 Borel 积可测空间上可测；由 `thm.tonelli` 和平移不变性，

> 续见 proofs/imp.convolution-l1-well-defined.3.md
