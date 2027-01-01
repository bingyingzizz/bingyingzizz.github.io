# 在同伦参数网格中比较闭折线并抵消共边
`imp.holomorphic-integral-homotopy` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.holomorphic-integral-homotopy` 全纯积分的同伦不变性

现两次而相消，首尾竖线段也因 $H(0,s)=H(1,s)$ 相消，余下
$$\oint_{P_j}f(z)\,\mathrm dz-\oint_{P_{j+1}}f(z)\,\mathrm dz=0.$$
对 $j$ 依次应用，再比较端曲线与 $P_0,P_n$，即得所求等式。四边形允许退化或自交，所用仅是圆盘内任意闭路积分为零。

> 设 $\Omega\subseteq\mathbb C$ 为开集，$f$ 在 $\Omega$ 上全纯，$\gamma_0,\gamma_1:[0,1]\to\Omega$ 为分段 $C^1$ 闭曲线。若存在连续映射 $H:[0,1]^2\to\Omega$，满足 $H(t,0)=\gamma_0(t)$、$H(t,1)=\gamma_1(t)$、$H(0,s)=H(1,s)$，则
$$\oint_{\gamma_0} f(z)\,\mathrm dz=\oint_{\gamma_1} f(z)\,\mathrm dz.$$
