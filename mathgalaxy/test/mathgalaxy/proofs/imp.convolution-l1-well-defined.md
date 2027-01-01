# Borel 代表元、Tonelli 与逐点零集不变性
`imp.convolution-l1-well-defined` · 推出 · strong 边 · 根 `../`

`def.convolution-pointwise` 函数的点态卷积 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `prop.completion-measurable-function` 完备化后可改在零集上 + `cor.borel-product` 可数积的 Borel 代数 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.convolution-l1-well-defined` L¹ 卷积的几乎处处存在性与范数估计

实轴 Lebesgue 测度是 Borel 长度测度的完备化（`def.lebesgue-measure-euclidean`）。平移及反射把半开区间送到同长度的半开区间（反射交换左右开闭），由 `prop.lebesgue-euclidean-boxes` 的唯一性保持 Borel 长度测度，故也保持完备化的测度与零集。从示性函数再到简单函数、非负可测函数，可得相应积分变量代换。

> 续见 proofs/imp.convolution-l1-well-defined.2.md
