# 周期化后计算 Fourier 系数，用 Parseval 确定连续函数
`imp.poisson-summation-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-periodization` Schwartz 函数的周期化与整数频率采样 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式 → `thm.poisson-summation-schwartz` Poisson 求和公式

右边各项的模为 $|\hat f(n)|$。由 `prop.weierstrass-m-test` 和 `thm.uniform-limit-continuous`，右边在全实轴上绝对一致收敛于连续的 $1$ 周期函数 $H$。乘以 $e^{-2\pi imx}$ 保持一致收敛。对实部和虚部分别用 `thm.uniform-limit-integral`，再用 `prop.circle-exponential-orthogonality` 取 $L=1$，得


> 续见 proofs/imp.poisson-summation-schwartz.3.md
