# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

**$|I_{1}|\le B/R$**：在 $C_{+}$ 上 $x=\operatorname{Re}z>0$，由 (1)(3)，$\bigl|\int_{T}^{\infty}fe^{-tz}\mathrm{d}t\bigr||F|\le B e^{-Tx}/x\cdot e^{Tx}\cdot2x/R=2B/R$；再乘 $|\mathrm{d}z|/|z|=|\mathrm{d}z|/R$、沿长度 $\pi R$ 积分，得 $|I_{1}|\le B/R$。

> 续见 proofs/imp.newman-contour.7.md
