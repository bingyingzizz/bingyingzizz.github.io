# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

写 $h=z-a$。一阶展开为 $g(a+h)=g(a)+g_z(a)h+g_{\bar z}(a)\bar h+o(|h|)$。沿正向圆周积分，常数项和线性项中的 $h$ 项积分为零，且 $\bar h=r^2/h$，余项的积分至多为周长乘以余项模的上确界。因此
$$0=2\pi i r^2g_{\bar z}(a)+o(r^2).$$
除以 $r^2$ 再令 $r\to0$，由 Cauchy–Riemann 判据知 $g$ 全纯。在 $\overline{D'}$ 上对 $f$ 的实部与虚部分别应用 Heine–Cantor 定理，得 $f$ 一致连续。由于核非负、积分为

> 续见 proofs/imp.morera.7.md
