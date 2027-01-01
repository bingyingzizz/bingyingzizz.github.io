# 一致连续性控制近处、核尾积分控制远处
`imp.gaussian-approximate-identity-uniform` · 推出 · strong 边 · 根 `../`

`def.convolution-pointwise` 函数的点态卷积 + `thm.gaussian-kernels-good` Gauss 核是好核 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `def.uniform-continuity` 一致连续 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.gaussian-approximate-identity-uniform` Gauss 核对有界一致连续函数的一致逼近

令 $M=\sup_x|f(x)|<\infty$。由 `thm.gaussian-kernels-good`，$K_\delta$ 非负且质量为一。平移、反射保持实轴 Lebesgue 长度测度（半开区间长度不变，见 `prop.lebesgue-euclidean-boxes` 的唯一性），故

$$\int_{\mathbb R}|f(t)|K_\delta(x-t)\,dt\le M\int_{\mathbb R}K_\delta(t)\,dt=M.$$

这满足 `def.convolution-pointwise` 的绝对可积条件。作变量代换后，由质量为一和积分线性性得

$$(f*K_\delta)(x)-f(x)=\int_{\mathbb R}K_\delta(t)(f(x-t)-f(x))\,dt.$$

> 续见 proofs/imp.gaussian-approximate-identity-uniform.2.md
