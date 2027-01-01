# 一致连续性控制近处、核尾积分控制远处
`imp.gaussian-approximate-identity-uniform` · 推出 · strong 边 · 根 `../`

`def.convolution-pointwise` 函数的点态卷积 + `thm.gaussian-kernels-good` Gauss 核是好核 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `def.uniform-continuity` 一致连续 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.gaussian-approximate-identity-uniform` Gauss 核对有界一致连续函数的一致逼近

给定 $\varepsilon>0$，由一致连续性取 $\eta>0$，使 $|t|<\eta$ 时 $|f(x-t)-f(x)|<\varepsilon$ 对一切 $x$ 成立。由 `prop.integral-abs-ineq`，

$$|(f*K_\delta)(x)-f(x)|\le\varepsilon+2M\int_{|t|\ge\eta}K_\delta(t)\,dt.$$

右端不依赖 $x$，且由 `thm.gaussian-kernels-good` 的尾积分性质，最后一项随 $\delta\downarrow0$ 趋于零。取上确界再令 $\delta\downarrow0$，上极限至多 $\varepsilon$；任意 $\varepsilon>0$ 即得结论。
