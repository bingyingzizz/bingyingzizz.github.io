# 截面曲率　`def.sectional-curvature`　·　说明
根 `../`

⚠ **逐点 $\ne$ 整体**：那条 $R(X,Y)Z = K(\langle Y,Z\rangle X - \langle X,Z\rangle Y)$ 只在**同一个点** $p$ 上成立。要让 $K$ 成为整块流形的常数还要额外条件：$\dim M \ge 3$ 时在每个连通分支上由 `thm.schur-sectional-curvature`自动成立（逐点常曲率 $\implies$ 整体常曲率）；而 $\dim M = 2$ 时**不成立** —— 取半轴 $a = b = 1$、$c = 2$ 的椭球面（$x^{2}+y^{2}+z^{2}/4 = 1$）：$c$ 轴端点处 $K = c^{2}/(a^{2}b^{2}) = 4$，$a$ 轴端点处 $K = a^{2}/(b^{2}c^{2}) = 1/4$。二维时逐点只有一个截面，「与 $\sigma$ 无关」平凡成立，$K$ 却并非常数。

按此符号约定，二维情形的分子是 $R_{1221}$，见 `def.gauss-curvature`。
