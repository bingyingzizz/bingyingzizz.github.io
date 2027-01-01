# Borel 代表元、Tonelli 与逐点零集不变性
`imp.convolution-l1-well-defined` · 推出 · strong 边 · 根 `../`

`def.convolution-pointwise` 函数的点态卷积 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `prop.completion-measurable-function` 完备化后可改在零集上 + `cor.borel-product` 可数积的 Borel 代数 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.convolution-l1-well-defined` L¹ 卷积的几乎处处存在性与范数估计

$$\int_{\mathbb R}\int_{\mathbb R}|f(t)g(x-t)|\,dt\,dx=\int_{\mathbb R}|f(t)|\left(\int_{\mathbb R}|g(x-t)|\,dx\right)dt=\|f\|_1\|g\|_1<\infty.$$

因此内层积分对几乎处处的 $x$ 有限。由 `thm.fubini-tonelli`，复值积分在此几乎处处给出可测函数，异常点置零后，由 `prop.integral-abs-ineq` 取绝对值、积分即得 $\|f*g\|_1\le\|f\|_1\|g\|_1$。

> 续见 proofs/imp.convolution-l1-well-defined.4.md
