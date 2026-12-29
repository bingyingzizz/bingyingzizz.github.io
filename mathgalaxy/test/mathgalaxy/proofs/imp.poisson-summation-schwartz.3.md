# 周期化后计算 Fourier 系数，用 Parseval 确定连续函数
`imp.poisson-summation-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-periodization` Schwartz 函数的周期化与整数频率采样 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式 → `thm.poisson-summation-schwartz` Poisson 求和公式

$$\int_0^1 H(x)e^{-2\pi imx}\,dx=\lim_{N\to\infty}\sum_{|n|\le N}\hat f(n)\delta_{nm}=\hat f(m).$$
令 $D(t)=(F-H)(t/(2\pi))$。归一化积分中 $t=2\pi x$ 的等距分割对应 $[0,1]$ 的等距分割，故 $D$ 的全部 Fourier 系数为零。由 `cor.fourier-parseval-riemann`，$\int_0^{2\pi}|D|^2=0$。若 $D$ 在一点非零，则连续性使 $|D|^2$ 在一段区间上有正下界，矛盾。故 $F=H$。取

> 续见 proofs/imp.poisson-summation-schwartz.4.md
