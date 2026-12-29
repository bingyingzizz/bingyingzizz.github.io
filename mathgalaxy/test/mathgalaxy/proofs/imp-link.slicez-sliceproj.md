# 切片上的直和与张量积交换
`imp-link.slicez-sliceproj` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `thm.sheafification` 层化 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.slice-shriek-z` 切片左伴随作用于常整数群层 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `prop.tensor-unit` 张量积的左右单位同构 + `prop.tensor-symmetry` 交换环上张量积的对称律 → `prop.slice-shriek-projection` 切片的投影公式

由 `thm.giraud` 取表示拓扑斯的小景。在其上，$j_!M$ 是预层 $U\mapsto\bigoplus_{s\in X(U)}M(U,s)$ 的层化，$j^{-1}N(U,s)=N(U)$。由 `prop.abelian-sheaf-tensor-construction`，层张量积由逐对象张量后层化得到。可以把中间层化移到最后：左伴随直和公式作用于预层后再层化，与先在切片层化再用 $j_!$ 相同，因为向任一层 $A$ 的映射都对应原预层到切片层 

> 续见 proofs/imp-link.slicez-sliceproj.2.md
