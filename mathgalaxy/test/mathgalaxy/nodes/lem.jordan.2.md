# Jordan 引理　`lem.jordan`　·　续页（第 2 页）
[在星图里打开](../#n=lem.jordan)　·　第 1 页 [nodes/lem.jordan.md](./lem.jordan.md)

## 陈述（续）
上半平面的大半圆弧上，$e^{iaz}$（$a > 0$）在圆弧顶部指数衰减；只要 $f$ 在弧上一致趋于零，$f e^{iaz}$ 在弧上的积分就趋于零 —— 比「弧长乘最大模」的粗糙估计强得多。

设 $f$ 在 $\{\, \operatorname{Im} z \ge 0,\ |z| \ge R_0 \,\}$ 上连续，且

$$\lim_{R \to \infty}\ \max_{|z| = R,\ \operatorname{Im} z \ge 0} |f(z)| = 0.$$

则对任意 $a > 0$，以 $C_R$ 记上半平面内半径为 $R$ 的半圆弧（从 $R$ 到 $-R$，逆时针），有

$$\lim_{R \to \infty} \int_{C_R} f(z)\, e^{i a z}\,\mathrm{d}z = 0.$$

定量形式：若 $|f(z)| \le M_R$ 于 $C_R$ 上，则

$$\left| \int_{C_R} f(z)\, e^{i a z}\,\mathrm{d}z \right| \le \frac{\pi M_R}{a}.$$

> 续见 [nodes/lem.jordan.3.md](./lem.jordan.3.md)
