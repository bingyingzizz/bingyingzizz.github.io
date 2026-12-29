# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

记矩形 $R = A \times B$（$A \in \mathcal{M}$，$B \in \mathcal{N}$），$\mu_{0}(R) := \mu(A)\nu(B)$，约定 $0 \cdot \infty = 0$。

**① 引理（矩形的可数可加性）。** 若矩形 $A \times B = \bigsqcup_{j} (A_j \times B_j)$（可数或有限不交并），则 $\mu(A)\nu(B) = \sum_j \mu(A_j)\nu(B_j)$。

> 续见 proofs/imp.product-measure.2.md
