# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

**② $\mathcal{A}$ 是集合代数。** $\mathcal{A}$ := 矩形的有限不交并。两个矩形的交仍是矩形：$(A \times B) \cap (A' \times B') = (A \cap A') \times (B \cap B')$；矩形之差：$(A \times B) \setminus (A' \times B') = \bigl((A \setminus A') \times B\bigr) \sqcup \bigl((A \cap A') \times (B \setminus B')\bigr)$ 是两个不交矩形的并。故矩形族是基本类。由 `prop.fundamental-class-ring`，有限不交并组成集合环，又含 $X \times Y$，故是集合代数。

> 续见 proofs/imp.product-measure.5.md
