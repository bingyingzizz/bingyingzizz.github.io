# 选取以子空间的一组基开头的基
`imp.annihilator-dimension` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.evaluation-bidual` 求值映射与代数双对偶 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `prop.subspace-criterion` 子空间判据 + `prop.linear-hom-operations` 线性映射的运算 → `prop.annihilator-dimension` 零化子的维数与二重零化子

以下设 $V$ 有限维。将 $U$ 的基 $v_1,\ldots,v_k$ 扩充为 $V$ 的基 $v_1,\ldots,v_n$。按对偶基展开，泛函在 $U$ 上为零当且仅当前 $k$ 个系数为零。故 $U^0$ 由余下的 $n-k$ 个对偶基向量张成。它们是对偶基的一部分，因而线性无关，故构成基，维数为 $n-k$。

> 续见 proofs/imp.annihilator-dimension.3.md
