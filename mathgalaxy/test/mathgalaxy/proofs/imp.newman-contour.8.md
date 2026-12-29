# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

**$I_{3}\to0$**：在 $C_{-}$ 上 $x\le0$；弦 $x=-\delta$ 上 $|F|\le2e^{-\delta T}$；圆弧上 $|F|=e^{xT}2|x|/R$。圆弧上给定 $\varepsilon>0$：$|x|\le\varepsilon R/2$ 处 $|F|\le\varepsilon$，其余 $x\le-\varepsilon R/2$ 处 $|F|\le2e^{-\varepsilon RT/2}$，故 $F$ 在紧集 $C_{-}$ 上一致趋于 $0$；$g$ 有界、$|z|\ge\delta$，故 $I_{3}\to0$（$T\to\infty$）。

> 续见 proofs/imp.newman-contour.9.md
