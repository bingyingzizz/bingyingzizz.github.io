# 验证切向投影联络的公理，并由差张量证明唯一性
`imp.tu-surface-connection` · 推出 · strong 边 · 根 `../`

`prop.surface-induced-metric` 浸入曲面的诱导度量 + `def.affine-connection` 仿射联络 + `def.connection-form` 联络形式 + `def.lie-bracket` Lie 括号 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `prop.surface-induced-connection` 曲面的切向投影联络

令 $r:S\hookrightarrow\mathbb R^3$ 为包含映射。逐分量有 $Y^\alpha=Y(r^\alpha)$，从而
$$\mathrm dY(X)-\mathrm dX(Y)=([X,Y]r^\alpha)_{\alpha=1}^3=\mathrm dr([X,Y]).$$
右端已切向，故投影后得无挠性。对欧氏内积用乘积法则，因 $Y,Z$ 均切向，
$$X\langle Y,Z\rangle=\langle P(\mathrm dY(X)),Z\rangle+\langle Y,P(\mathrm dZ(X))\rangle.$$
这就是保度量性。

> 续见 proofs/imp.tu-surface-connection.3.md
