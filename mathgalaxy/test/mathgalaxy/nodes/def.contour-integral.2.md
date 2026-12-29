# 复围道积分　`def.contour-integral`　·　续页（第 2 页）
[在星图里打开](../#n=def.contour-integral)　·　第 1 页 [nodes/def.contour-integral.md](./def.contour-integral.md)

## 陈述（续）
把路径切成很多小段，每段用 $f$ 在该点的值乘上这一小段对应的**复位移**，加起来取极限 —— 就是沿这条路径的积分。

设 $\gamma: [a, b] \to \mathbb{C}$ 分段 $C^1$，$f$ 在 $\gamma$ 上连续。

令 $z=\gamma(t)$，以实参数积分定义围道积分。

$$\int_\gamma f(z)\,\mathrm{d}z := \int_a^b f(\gamma(t))\,\gamma'(t)\,\mathrm{d}t,$$

右端是实参数 $t$ 上的复值 Riemann 积分。拆成实部虚部（$f = u + iv$，$z = x + iy$）就是两条实线积分：

$$\int_\gamma f\,\mathrm{d}z = \int_\gamma (u\,\mathrm{d}x - v\,\mathrm{d}y) + i\int_\gamma (v\,\mathrm{d}x + u\,\mathrm{d}y).$$

$\gamma$ 为闭曲线时记 $\oint_\gamma$。分割和表示、反向公式及长度估计见 `prop.contour-sum-estimate`。

> 续见 [nodes/def.contour-integral.3.md](./def.contour-integral.3.md)
