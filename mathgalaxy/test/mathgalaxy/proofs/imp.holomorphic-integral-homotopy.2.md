# 在同伦参数网格中比较闭折线并抵消共边
`imp.holomorphic-integral-homotopy` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.holomorphic-integral-homotopy` 全纯积分的同伦不变性

**取尺度。** 由 `cor.heine-borel`，参数正方形紧，故连续像 $K=H([0,1]^2)$ 紧且包含在开集 $\Omega$ 内。若 $\Omega\ne\mathbb C$，距离函数 $z\mapsto\operatorname{dist}(z,\mathbb C\setminus\Omega)$ 连续且在 $K$ 上处处正，由 `thm.evt` 取正最小值；取 $\delta$ 为该最小值的

> 续见 proofs/imp.holomorphic-integral-homotopy.3.md
