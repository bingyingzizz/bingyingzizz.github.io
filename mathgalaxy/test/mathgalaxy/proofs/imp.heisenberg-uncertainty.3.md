# 用 Plancherel 转换频率二阶矩，再解取等方程
`imp.heisenberg-uncertainty` · 推出 · strong 边 · 根 `../`

`prop.schwartz-position-derivative` Schwartz 函数的位置与导数范数估计 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `thm.plancherel-schwartz` Schwartz 空间上的 Plancherel 公式 + `prop.exp-properties` 指数函数的加法公式与复导数 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `thm.gaussian-kernels-good` Gauss 核是好核 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 → `thm.heisenberg-uncertainty` Heisenberg 不确定性不等式

当 $x_0=\xi_0=0$ 时，由上述范数估计的等号条件，取等当且仅当 $\psi'=-2Bx\psi$，其中 $B>0$。由 `prop.exp-properties` 和乘积法则，$(e^{Bx^2}\psi)'=0$，对实虚部分别用 `cor.constant-iff-zero-derivative` 得 $\psi=Ae^{-Bx^2}$。取 $\delta=\pi/(2B)$，由 `thm.gaussian-kernels-good` 的质量公式，$1=|A|^2\sqrt\delta$。反之满足此归一化的高斯函数由 `prop.gaussian-schwartz` 属于 $\mathcal S$，且 

> 续见 proofs/imp.heisenberg-uncertainty.4.md
