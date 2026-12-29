# 在参数方块中比较两条边路
`imp.pi1-free-homotopy` · 推出 · strong 边 · 根 `../`

`prop.pi1-basepoint` 基点变换 + `prop.induced-homomorphism` 诱导同态 + `lem.path-product` 道路拼接的算律 + `def.path-concatenation` 道路拼接 + `def.path-homotopy` 道路同伦 + `def.homotopy-maps` 映射同伦 + `prop.relative-homotopy-equivalence` 相对同伦是等价关系 + `def.deformation-retraction` 形变收缩 + `def.path-connected` 道路连通 + `def.simply-connected` 单连通 → `prop.pi1-free-homotopy` 基本群的同伦不变性

**同伦等价。** 取连续映射 $h:Y\to X$，使 $h\circ f\simeq\mathrm{id}_X$ 且 $f\circ h\simeq\mathrm{id}_Y$。记 $y_0=f(x_0)$、$x_1=h(y_0)$、$y_1=f(x_1)$。由 `prop.relative-homotopy-equivalence`，同伦关系对称，故可对从 $\mathrm{id}_X$ 到 $h\circ f$ 的同伦用上面的等式。结合 `prop.induced-homomorphism` 的函子性，
$$h_*\circ f_*:\pi_1(X,x_0)\to\pi_1(X,x_1)$$
等于一个换基点同构，其中 $h_*:\pi_1(Y,y_0)\to\pi_1(X,x_1)$。因此 

> 续见 proofs/imp.pi1-free-homotopy.4.md
