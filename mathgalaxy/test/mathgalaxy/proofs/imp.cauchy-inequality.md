# 高阶导数公式 + ML 不等式 $\implies$ Cauchy 不等式
`imp.cauchy-inequality` · 推出 · strong 边 · 根 `../`

`prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.cauchy-higher-derivative` 高阶导数公式 → `thm.cauchy-inequality` Cauchy 不等式

取 $0 < r < R$。由高阶导数公式，在圆周 $|\zeta - z_0| = r$ 上

$$f^{(n)}(z_0) = \frac{n!}{2\pi i}\oint_{|\zeta - z_0| = r}\frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\,\mathrm{d}\zeta.$$

取模，把 $|\mathrm{d}\zeta|$ 的总长 $2\pi r$ 与分母的 $r^{n+1}$ 提出来：

$$\left| f^{(n)}(z_0) \right| \le \frac{n!}{2\pi} \cdot \frac{\max_{|\zeta - z_0| = r}|f(\zeta)|}{r^{n+1}} \cdot 2\pi r \le \frac{n!\,M(r)}{r^n},$$

其中 $M(r) = \sup_{B(z_0, r)}|f|$（从开圆盘内沿半径趋近圆周各点，由连续性知圆周上的最大值不超过开圆盘上的上确界）。$M(r)$ 关于 $r$ 单调不减，故 $M(r) \le M(R)$，得 $|f^{(n)}(z_0)| \le n! M(R)/r^n$。

> 续见 proofs/imp.cauchy-inequality.2.md
