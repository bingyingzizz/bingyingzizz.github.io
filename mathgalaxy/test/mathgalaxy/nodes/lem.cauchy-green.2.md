# Cauchy–Green 恒等式　`lem.cauchy-green`　·　续页（第 2 页）
[在星图里打开](../#n=lem.cauchy-green)　·　第 1 页 [nodes/lem.cauchy-green.md](./lem.cauchy-green.md)

## 陈述（续）
沿闭曲线的复积分，可以换算成曲线内部面积上的一个二重积分，被积的正是 $\partial f/\partial \bar z$ —— 于是「全纯 $\implies$ 积分为零」变成了「被积函数是 $0$」。

设 $\Omega$ 是有界区域，边界 $\partial\Omega$ 是一条分段 $C^1$ 的简单闭曲线，取正向（逆时针）。若 $f \in C^1(\overline{\Omega})$，则

$$\int_{\partial\Omega} f(z)\,\mathrm{d}z = 2i \iint_{\Omega} \frac{\partial f}{\partial \bar z}(z)\,\mathrm{d}x\,\mathrm{d}y.$$

特别地，在上述闭包正则性假设下，若 $f$ 在 $\Omega$ 上全纯，则右端为零，即 $\displaystyle\oint_{\partial\Omega} f\,\mathrm{d}z = 0$。

> 续见 [nodes/lem.cauchy-green.3.md](./lem.cauchy-green.3.md)
