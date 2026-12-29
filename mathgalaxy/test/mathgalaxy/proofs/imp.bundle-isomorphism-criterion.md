# 在局部平凡化中求逆矩阵
`imp.bundle-isomorphism-criterion` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-morphism` 向量丛同态 + `def.topological-vector-bundle` 拓扑向量丛 + `def.vector-bundle` 向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据

丛同构的逆逐纤维给出 $\varphi_p$ 的逆，所以每个 $\varphi_p$ 是线性同构。

反过来，设每个 $\varphi_p$ 是线性同构。若 $M=\emptyset$，两个总空间都是空集，结论成立。以下设 $M\ne\emptyset$。此时两丛的秩相等，记为 $k$。$\varphi$ 覆盖 $M$ 上的恒等映射，又在每根纤维上是双射，所以 $\varphi$ 是双射。逆映射 $\psi$ 与丛投影交换，并且逐纤维线性。只需验证 $\psi$ 连续，这是局部问题。取开集 $U\subseteq M$，使 $E$ 与 $E'$ 在 $U$ 上分别有逐纤维线性的局部平凡化 $\Phi$ 与 $\Phi'$。

> 续见 proofs/imp.bundle-isomorphism-criterion.2.md
