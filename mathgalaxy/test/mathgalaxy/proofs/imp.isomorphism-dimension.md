# 在两组基之间传递双射
`imp.isomorphism-dimension` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.dimension` 维数良定义 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-inverse` 线性同构的逆 + `prop.linear-hom-operations` 线性映射的运算 + `prop.bijection-inverse` 双射与双侧逆 → `prop.isomorphism-dimension` 同构的维数判据

设 $T:V\to W$ 是线性同构，取 $V$ 的基 $B$。由 `prop.linear-inverse`，$T^{-1}$ 也是线性映射。由满射性，任意 $w\in W$ 的原像 $T^{-1}(w)$ 都能用 $B$ 展开，施以 $T$ 可见 $T(B)$ 张成 $W$。若基向量的像之间有有限线性关系，施以线性的逆映射就得到原基向量间的同系数关系，故所有系数为零。又由单射性，基向量的像两两不同。于是 $T(B)$ 是基且与 $B$ 等势，由 `thm.dimension`，维数相等。

> 续见 proofs/imp.isomorphism-dimension.2.md
