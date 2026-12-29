# 由无挠和保度量性解出公式并局部粘合
`imp.levi-civita-koszul` · 推出 · strong 边 · 根 `../`

`def.affine-connection` 仿射联络 + `def.riemannian-metric` Riemann 度量 + `def.lie-bracket` Lie 括号 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.torsion-free-connection` 无挠联络 + `def.metric-compatible-connection` 保度量联络 → `prop.levi-civita-connection` Levi-Civita 联络存在唯一性

义
$$\Gamma^\ell_{ki}g_{\ell j}+\Gamma^\ell_{kj}g_{i\ell}=\partial_k g_{ij},$$
代入对 $g(Y,Z)=g_{ij}Y^iZ^j$ 的乘积求导，恰得保度量性。

> 续见 proofs/imp.levi-civita-koszul.4.md
