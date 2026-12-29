# 用 Plancherel 转换频率二阶矩，再解取等方程
`imp.heisenberg-uncertainty` · 推出 · strong 边 · 根 `../`

`prop.schwartz-position-derivative` Schwartz 函数的位置与导数范数估计 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `thm.plancherel-schwartz` Schwartz 空间上的 Plancherel 公式 + `prop.exp-properties` 指数函数的加法公式与复导数 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `thm.gaussian-kernels-good` Gauss 核是好核 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 → `thm.heisenberg-uncertainty` Heisenberg 不确定性不等式

按 `prop.schwartz-position-derivative` 取 $u=(x-x_0)\psi$、$v=\psi'-2\pi i\xi_0\psi$。两者均属 Schwartz 空间，由 `prop.fourier-transform-rules` 和积分线性性，
$$\hat v(\xi)=2\pi i(\xi-\xi_0)\hat\psi(\xi).$$
因此由 `thm.plancherel-schwartz`，两个二阶矩的乘积为


> 续见 proofs/imp.heisenberg-uncertainty.2.md
