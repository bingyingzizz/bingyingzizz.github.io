# 在两组基之间传递双射
`imp.isomorphism-dimension` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.dimension` 维数良定义 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-inverse` 线性同构的逆 + `prop.linear-hom-operations` 线性映射的运算 + `prop.bijection-inverse` 双射与双侧逆 → `prop.isomorphism-dimension` 同构的维数判据

反过来，由基扩充定理分别取基 $B,C$。维数相等给出双射 $f:B\to C$。把 $f$ 和它的逆分别从基上线性延拓。由 `prop.linear-hom-operations`，两个复合都线性。它们在各自的基上都是恒等映射，由延拓唯一性，在整个空间上也都是恒等映射。由 `prop.bijection-inverse`，延拓得到的线性映射是双射，故为线性同构。

> 同一域上的向量空间线性同构恰好当维数相等，任意维时用选择公理。
