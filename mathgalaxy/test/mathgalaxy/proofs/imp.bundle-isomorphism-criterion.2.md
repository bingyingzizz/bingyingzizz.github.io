# 在局部平凡化中求逆矩阵
`imp.bundle-isomorphism-criterion` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-morphism` 向量丛同态 + `def.topological-vector-bundle` 拓扑向量丛 + `def.vector-bundle` 向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据

**秩为零。** $k=0$ 时，$\Phi'\circ\varphi\circ\Phi^{-1}$ 是 $U\times\mathbb K^0$ 上的恒等映射，所以在 $U$ 上 $\psi=\Phi^{-1}\circ\Phi'$，它连续。

**秩为正。** 设 $k\ge1$。映射 $\Phi'\circ\varphi\circ\Phi^{-1}$ 写作
$$(p,a)\longmapsto(p,A(p)a),$$
其中 $A(p)$ 是 $k$ 阶方阵，第 $j$ 列是该映射在 $(p,e_j)$ 处的第二分量。$\varphi$ 连续，所以 $A$ 的各元连续。$\varphi_p$ 可逆，由 `lem.matrix-inverse-regularity`，$A^{-1}$ 的各元连续。在上述平凡化下，$\psi$ 写作 $(p,b)\mapsto(p,A(p)^{-1}b)$，因而连续。

> 续见 proofs/imp.bundle-isomorphism-criterion.3.md
