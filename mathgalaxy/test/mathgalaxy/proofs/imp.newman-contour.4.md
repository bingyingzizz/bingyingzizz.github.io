# 对核 $F=e^{zT}(1+z^{2}/R^{2})$ 用 Cauchy 积分公式，再分段估计围道
`imp.newman-contour` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.dct` 控制收敛定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `def.contour-integral` 复围道积分 + `def.analytic-continuation` 解析延拓 + `def.holomorphic` 全纯函数 → `lem.newman-tauberian` Newman 解析定理

$$g(0)-g_{T}(0)=\frac{1}{2\pi i}\oint_{C}\bigl(g-g_{T}\bigr)(z)\,F(z)\,\frac{\mathrm{d}z}{z}.\tag{2}$$

令 $C_{+}=C\cap\{\operatorname{Re}z>0\}$、$C_{-}=C\cap\{\operatorname{Re}z\le0\}$，把 (2) 拆成三段 $I_{1}+I_{2}+I_{3}$：$I_{1}$ 在 $C_{+}$ 上用 $g-g_{T}=\int_{T}^{\infty}fe^{-zt}\,\mathrm{d}t$，$I_{2}$ 在 $C_{-}$ 上用 $-g_{T}=-\int_{0}^{T}fe^{-zt}\,\mathrm{d}t$，$I_{3}$ 是 $g$ 在 $C_{-}$ 上的部分。

> 续见 proofs/imp.newman-contour.5.md
