# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

固定 $R>0$。由解析延拓假设，$g$ 在闭半平面 $\{\operatorname{Re}z\ge0\}$ 的某开邻域上全纯；由 `cor.heine-borel`，闭半圆盘 $K=\{|z|\le R,\operatorname{Re}z\ge0\}$ 紧。在每点取开球使同心二倍球仍在该开邻域中，选有限个原球覆盖 $K$。取小于这有限个半径且小于 $R$ 的正数 $\delta$。把实部介于 $-\delta$ 与零之间的盘内点投影到虚轴，投影点在 $K$ 中，投影前的点位于相应二倍球中。因此 $g$ 在 $D=\{|z|\le R,\operatorname{Re}z\ge-\delta\}$ 上全纯。令 $C=\partial D$（正向），

> 续见 proofs/imp.newman-contour.3.md
