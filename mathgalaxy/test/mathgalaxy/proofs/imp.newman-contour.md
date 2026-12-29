# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

记 $B=\sup_{t\ge0}|f(t)|$。对 $T>0$ 令 $g_{T}(z)=\int_{0}^{T}f(t)e^{-zt}\,\mathrm{d}t$；在 $|z|\le R$ 上，被积函数关于 $z$ 的差商（增量模至多 $1$）由 $BT e^{(R+1)T}$ 控制，故由控制收敛可在积分号下求复导数，它是整函数，对 $\operatorname{Re}z>0$ 有

$$|g(z)-g_{T}(z)|\le B\,\frac{e^{-T\operatorname{Re}z}}{\operatorname{Re}z}.\tag{1}$$

> 续见 proofs/imp.newman-contour.2.md
