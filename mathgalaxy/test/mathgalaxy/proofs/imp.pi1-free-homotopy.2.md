# 在参数方块中比较两条边路
`imp.pi1-free-homotopy` · 推出 · strong 边 · 根 `../`

`prop.pi1-basepoint` 基点变换 + `prop.induced-homomorphism` 诱导同态 + `lem.path-product` 道路拼接的算律 + `def.path-concatenation` 道路拼接 + `def.path-homotopy` 道路同伦 + `def.homotopy-maps` 映射同伦 + `prop.relative-homotopy-equivalence` 相对同伦是等价关系 + `def.deformation-retraction` 形变收缩 + `def.path-connected` 道路连通 + `def.simply-connected` 单连通 → `prop.pi1-free-homotopy` 基本群的同伦不变性

$$(f\circ\alpha)*\gamma\simeq_p\gamma*(g\circ\alpha).$$
左侧拼接 $\bar\gamma$，由 `lem.path-product` 得
$$[g\circ\alpha]=[\bar\gamma*(f\circ\alpha)*\gamma]=\Pi_\gamma([f\circ\alpha]).$$
这就是 $g_*=\Pi_\gamma\circ f_*$。由 `prop.pi1-basepoint`，$\Pi_\gamma$ 是同构。

> 续见 proofs/imp.pi1-free-homotopy.3.md
