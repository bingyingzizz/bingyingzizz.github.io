# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

于是对每个固定 $R$，$|g(0)-g_{T}(0)|\le2B/R+o(1)$（$T\to\infty$）。先令 $T\to\infty$ 再令 $R\to\infty$，得 $g_{T}(0)=\int_{0}^{T}f\to g(0)$，即 $\int_{0}^{\infty}f=g(0)$。∎
