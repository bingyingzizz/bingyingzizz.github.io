# 挖洞 + 多连通 Cauchy–Goursat $\implies$ 留数定理
`imp.residue-theorem` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.residue-radius-independent` 留数与积分圆周的半径无关 → `thm.residue` 留数定理

$$0 = \oint_{\partial\Omega_\varepsilon} f\,\mathrm{d}z = \oint_{\partial\Omega} f\,\mathrm{d}z - \sum_{k=1}^{n}\oint_{|\zeta - z_k| = \varepsilon} f\,\mathrm{d}\zeta,$$

即 $\displaystyle\oint_{\partial\Omega} f\,\mathrm{d}z = \sum_{k=1}^{n}\oint_{|\zeta - z_k| = \varepsilon} f\,\mathrm{d}\zeta$。

**认出留数。** 由 `prop.residue-radius-independent`，右端每一项等于 $2\pi i\operatorname{Res}(f, z_k)$，且与 $\varepsilon$ 无关。故

$$\oint_{\partial\Omega} f\,\mathrm{d}z = 2\pi i\sum_{k=1}^{n}\operatorname{Res}(f, z_k).$$

这里已同时计入原有内边界与新增小圆。∎
