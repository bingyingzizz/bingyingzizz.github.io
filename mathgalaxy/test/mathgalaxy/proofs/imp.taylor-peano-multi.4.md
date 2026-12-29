# 低一阶 Taylor 展开与紧集上一致连续性给出一致 Peano 余项
`imp.taylor-peano-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor-multi` 多元 Taylor 公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.mixed-partials` 混合偏导相等 + `prop.differential-directions` 全微分决定方向导数 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `prop.taylor-peano-multi` 多元 Taylor–Peano 公式

当 $k=1$ 时，由连续偏导蕴含可微（`thm.continuous-partials-differentiable`）先知全微分存在，再由全微分的标准基表示 `prop.differential-directions` 识别一阶项。$k=2$ 的实值情形，混合偏导相等；对角项系数为 $1/2$，非对角项成对归并，恰得 $\tfrac12h^{\mathsf T}H_f(a)h$。
