# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

**$|I_{2}|\le B/R$**：$h(z)=\int_{0}^{T}fe^{-tz}\mathrm{d}t$ 整，$hF/z$ 在弦与左侧外弧围成的闭弓形邻域上全纯（该弓形满足 $\operatorname{Re}z\le-\delta$，不含 $0$）；由 Cauchy 定理把 $C_{-}$ 变形为左半圆 $L=\{|z|=R,\operatorname{Re}z\le0\}$。在 $L$ 上除端点外有 $x<0$，$|h|\le B(e^{-Tx}-1)/(-x)\le Be^{-Tx}/(-x)$，于是 $|hF|\le Be^{-Tx}/(-x)\cdot e^{Tx}\cdot2(-x)/R=2B/R$，同得 $|I_{2}|\le B/R$。

> 续见 proofs/imp.newman-contour.8.md
