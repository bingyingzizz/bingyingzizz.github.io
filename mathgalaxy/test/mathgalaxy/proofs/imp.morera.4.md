# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

**圆周。** 固定两个同心开圆盘 $\overline D\subset D'$、$\overline{D'}\subset\Omega$。取非负光滑函数 $\rho$，支集在单位圆盘内，平面积分为一。令 $\rho_\varepsilon(w)=\varepsilon^{-2}\rho(w/\varepsilon)$，取 $\varepsilon$ 小于两圆盘的半径差。在 $D$ 上令
$$g(z)=\int_{D'} f(u)\rho_\varepsilon(z-u)\,\mathrm dA(u)=\int_{|w|\le\varepsilon} f(z-w)\rho_\varepsilon(w)\,\mathrm dA(w).$$
第一式中核的各阶差商在紧集上一致趋于相

> 续见 proofs/imp.morera.5.md
