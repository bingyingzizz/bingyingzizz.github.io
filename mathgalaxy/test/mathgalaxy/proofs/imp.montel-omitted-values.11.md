# 比较圆盘上的密度，再对球面坐标应用 Arzelà–Ascoli 定理
`imp.montel-omitted-values` · 推出 · strong 边 · 根 `../`

`thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.cauchy-higher-derivative` 高阶导数公式 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `prop.stereographic-circle` 球极投影保圆且保角 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `thm.arzela-ascoli` Arzelà–Ascoli 定理 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.hurwitz` Hurwitz 定理 + `thm.evt` 最值定理 + `thm.chain-rule-multi` 多元链式法则 + `prop.taylor-peano` Taylor 公式（Peano 余项） + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `def.connected` 连通与连通分量 → `thm.montel-omitted-values` Montel 漏值判据

hy–Riemann 方程，两次应用 `thm.chain-rule-multi` 得 $\Delta(v\circ f)=((\Delta v)\circ f)|f'|^2$（两个分量调和，梯度等长且正交）。取 

> 续见 proofs/imp.montel-omitted-values.12.md
