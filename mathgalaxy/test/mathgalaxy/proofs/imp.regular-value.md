# 隐函数定理 $\implies$ 正则值的原像是子流形
`imp.regular-value` · 推出 · strong 边 · 根 `../`

`def.regular-value` 正则值与临界值 + `thm.implicit-function` 隐函数定理 + `cor.linear-full-rank` 秩与单满射判据 + `prop.det-invertible` 行列式非零与可逆性 → `thm.regular-value` 正则值原像定理

先若 $n<m$，全微分的秩至多为 $n$，故像中的每个值都是临界值。以下设 $c$ 是正则值、$x_0 \in f^{-1}(c)$。要在 $x_0$ 附近把 $f^{-1}(c)$ 写成图。

**第一步：选主元。** $Df(x_0)$ 是 $m \times n$ 满秩矩阵。它的列向量张成目标空间，依次保留不在此前所选列张成空间中的列，就得到一组基。这些列组成的方阵可逆，故有某个 $m \times m$ 子式非零。重排坐标使**后** $m$ 个坐标对应的子式非零（把 $x$ 写成 $(u, v) \in \mathbb{R}^{n-m} \times \mathbb{R}^{m}$）。

> 续见 proofs/imp.regular-value.2.md
