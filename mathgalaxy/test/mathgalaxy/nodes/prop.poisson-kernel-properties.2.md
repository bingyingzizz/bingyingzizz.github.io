# Poisson 核的基本性质　`prop.poisson-kernel-properties`　·　续页（第 2 页）
[在星图里打开](../#n=prop.poisson-kernel-properties)　·　第 1 页 [nodes/prop.poisson-kernel-properties.md](./prop.poisson-kernel-properties.md)

## 陈述（续）
设 $|z| < r$，记 $\zeta = r e^{i\theta}$。Poisson 核有以下性质。

1. 它是全纯分式的实部：$P_r(z,\theta) = \operatorname{Re}\dfrac{\zeta + z}{\zeta - z}$。
2. 它恒为正：$P_r(z,\theta) > 0$。
3. 它的圆周平均为一：$\dfrac{1}{2\pi}\int_0^{2\pi} P_r(z,\theta)\,\mathrm{d}\theta = 1$。
4. 设 $|\xi| = r$，$\delta > 0$，$|z - \xi| < \delta/2$。对圆周上满足 $|\zeta - \xi| \ge \delta$ 的一切 $\zeta$，有 $P_r(z,\theta) \le 4(r^2 - |z|^2)/\delta^2$。因此 $z \to \xi$ 时，核在这部分圆周上一致趋于零。

> 续见 [nodes/prop.poisson-kernel-properties.3.md](./prop.poisson-kernel-properties.3.md)
