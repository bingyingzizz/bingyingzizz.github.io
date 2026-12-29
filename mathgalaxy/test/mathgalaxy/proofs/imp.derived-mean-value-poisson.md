# 在 Poisson 积分公式中取圆心
`imp.derived-mean-value-poisson` · 推出 · strong 边 · 根 `../`

`thm.poisson-formula` Poisson 积分公式 + `prop.circle-to-area-mean` 圆周均值推出面积均值 → `thm.harmonic-mean-value` 调和函数的均值性质

**把原点搬到 $a$。** 令 $v(h) := u(a+h)$。平移不改变偏导数之间的关系，故 $v$ 在 $B(0, R)$ 上调和。

**Poisson 公式**（对 $v$，$0 < \rho < R$、$|z| < \rho$）：

$$v(z) = \frac{1}{2\pi}\int_{0}^{2\pi} \frac{\rho^{2}-|z|^{2}}{|\rho e^{i\theta}-z|^{2}}\, v(\rho e^{i\theta})\,\mathrm{d}\theta .$$

**取 $z = 0$：** 核变成 $\dfrac{\rho^{2}-0}{\rho^{2}} = 1$，于是

$$u(a) = v(0) = \frac{1}{2\pi}\int_{0}^{2\pi} u\bigl(a + \rho e^{i\theta}\bigr)\,\mathrm{d}\theta ,$$

对每个 $0 < \rho < R$ 成立。取 $\rho=r$，就是所求的圆周均值公式。

> 续见 proofs/imp.derived-mean-value-poisson.2.md
