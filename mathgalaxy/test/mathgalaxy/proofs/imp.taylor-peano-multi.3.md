# 低一阶 Taylor 展开与紧集上一致连续性给出一致 Peano 余项
`imp.taylor-peano-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor-multi` 多元 Taylor 公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.mixed-partials` 混合偏导相等 + `prop.differential-directions` 全微分决定方向导数 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `prop.taylor-peano-multi` 多元 Taylor–Peano 公式

$\|R(a,h)\|\le C\omega(r)\|h\|^k$。取所示上确界并令 $r\downarrow0$ 得到一致结论。

> 续见 proofs/imp.taylor-peano-multi.4.md
