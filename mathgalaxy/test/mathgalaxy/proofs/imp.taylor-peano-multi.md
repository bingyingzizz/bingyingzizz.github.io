# 低一阶 Taylor 展开与紧集上一致连续性给出一致 Peano 余项
`imp.taylor-peano-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor-multi` 多元 Taylor 公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.mixed-partials` 混合偏导相等 + `prop.differential-directions` 全微分决定方向导数 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `prop.taylor-peano-multi` 多元 Taylor–Peano 公式

紧性保证存在 $\delta>0$，使 $K$ 的闭 $\delta$ 邻域完全包含于 $U$；例如以每点的小球覆盖紧集，取有限子覆盖后缩小半径。该闭邻域有界且闭，由 Heine–Borel 定理紧。所有第 $k$ 阶偏导在该邻域上一致连续。

> 续见 proofs/imp.taylor-peano-multi.2.md
