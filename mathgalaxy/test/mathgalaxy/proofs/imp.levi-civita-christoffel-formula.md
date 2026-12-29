# Koszul 公式在坐标标架中的表达
`imp.levi-civita-christoffel-formula` · 推出 · strong 边 · 根 `../`

`prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.christoffel-symbol` Christoffel 符号 + `def.riemannian-metric` Riemann 度量 + `prop.matrix-inverse-laws` 逆矩阵的唯一性与乘积求逆 → `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式

由 `prop.levi-civita-connection` 的 Koszul 公式，取 $X=\partial_i$、$Y=\partial_j$、$Z=\partial_\ell$。坐标向量场的 Lie 括号为零，故
$$2g(\nabla_{\partial_i}\partial_j,\partial_\ell)=\partial_i g_{j\ell}+\partial_jg_{i\ell}-\partial_\ell g_{ij}.$$
由 `def.christoffel-symbol`，左端为 $2\sum_k\Gamma^k_{ij}g_{k\ell}$。度量正定，矩阵可逆；乘逆矩阵并求和即得所述 Christoffel 公式。右端关于 $i,j$ 对称，所以 $\Gamma^k_{ij}=\Gamma^k_{ji}$。由此公式计算 $\Gamma^\ell_{ij}g_{\ell k}$ 与 $\Gamma^\ell_{ik}g_{j\ell}$ 的和，使用 

> 续见 proofs/imp.levi-civita-christoffel-formula.2.md
