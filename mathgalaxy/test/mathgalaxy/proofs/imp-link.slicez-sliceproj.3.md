# 切片上的直和与张量积交换
`imp-link.slicez-sliceproj` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `thm.sheafification` 层化 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.slice-shriek-z` 切片左伴随作用于常整数群层 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `prop.tensor-unit` 张量积的左右单位同构 + `prop.tensor-symmetry` 交换环上张量积的对称律 → `prop.slice-shriek-projection` 切片的投影公式

$$\bigoplus_{s\in X(U)}(M(U,s)\otimes N(U))\cong\left(\bigoplus_{s\in X(U)}M(U,s)\right)\otimes N(U).$$
同构来自 `prop.tensor-preserves-direct-sums` 中的保直和性，与限制时的分量合并相容。交换因子得第二式，再在第二式代入切片上的 $N=\mathbb Z$ 并用 `prop.slice-shriek-z` 中的 $j_!\mathbb Z=\mathbb Z[X]$。
