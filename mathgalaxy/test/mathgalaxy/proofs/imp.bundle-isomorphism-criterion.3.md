# 在局部平凡化中求逆矩阵
`imp.bundle-isomorphism-criterion` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-morphism` 向量丛同态 + `def.topological-vector-bundle` 拓扑向量丛 + `def.vector-bundle` 向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据

**光滑情形。** 设 $E,E'$ 是光滑向量丛，$\varphi$ 是光滑映射。取光滑的 $\Phi$ 与 $\Phi'$。$k=0$ 时 $\psi=\Phi^{-1}\circ\Phi'$ 光滑。$k\ge1$ 时 $A$ 的各元光滑且处处可逆，由 `lem.matrix-inverse-regularity`，$A^{-1}$ 光滑，所以 $\psi$ 光滑。反过来的方向由光滑丛同构的定义直接得到。∎
