# Schwartz 函数有界且一致连续的特例
`imp.gaussian-approximate-identity-schwartz-specialization` · 推出 · strong 边 · 根 `../`

`thm.gaussian-approximate-identity-uniform` Gauss 核对有界一致连续函数的一致逼近 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.mvt` Lagrange 中值定理 → `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近

若 $f\in\mathcal S(\mathbb R)$，由 `lem.schwartz-integrable-bounded`，$M=\sup|f|$ 与 $L=\sup|f'|$ 都有限。对实部、虚部分别用 `thm.mvt`，得 $|f(x)-f(y)|\le2L|x-y|$，因而一致连续。于是 `thm.gaussian-approximate-identity-uniform` 直接适用，卷积积分与原 Schwartz 定义相同。
