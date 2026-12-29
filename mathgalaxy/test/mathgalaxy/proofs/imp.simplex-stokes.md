# 逐坐标积分与斜面的交错符号
`imp.simplex-stokes` · 推出 · strong 边 · 根 `../`

`def.smooth-singular-complex` 光滑奇异单形链 + `def.standard-simplex` 标准单纯形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `def.exterior-derivative` 外微分（欧氏开集） + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `lem.simplex-stokes` 光滑单形的 Stokes 公式

在标准单形的参数域 $\{x_i\ge0,\sum_ix_i\le1\}$ 上，将 $(k-1)$-形式写成 $\sum_i(-1)^{i-1}a_i\,\mathrm dx^1\wedge\cdots\widehat{\mathrm dx^i}\cdots\wedge\mathrm dx^k$。外微分系数为 $\sum_i\partial_i a_i$。系数及导数在紧单形上连续，故可积。逐项用 Fubini 先对 $x_i$ 积分，再用微积分基本定理，得到上端斜面 $x_i=1-\sum_{j\ne i}x_j$ 与下端坐标面 $x_i=0$ 的差。坐标面由顶点次序取符号 $(-1)^i$，与略去 $\mathrm dx^i$ 的符号相乘得负号。斜面按顶点 $e_1,\ldots,e_k$ 用 $x_2,\ldots,x_k$ 作参数，代入 $\mathrm dx^1=-\sum_{i>1}\mathrm dx^i$，各项

> 续见 proofs/imp.simplex-stokes.2.md
