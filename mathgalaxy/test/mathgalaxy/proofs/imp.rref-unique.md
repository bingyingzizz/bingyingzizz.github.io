# 逐列消元，再由列间线性关系确定主元位置和其余列
`imp.rref-unique` · 推出 · strong 边 · 根 `../`

`prop.elementary-action` 初等矩阵如何作用在行与列上 + `def.column-space` 列空间 + `def.reduced-row-echelon-form` 行简化阶梯形 → `thm.rref-unique` 行简化阶梯形的存在唯一性

从左到右扫描各列。若当前列在尚未选作主元行的各行中全为零，就跳过该列。否则把其中一个非零元所在行换到未选区的首行，除以该非零元，再用此行消去该列其余元素。新主元行在先前各列中全为零，故这些列不受影响。每列至多选一次主元，结束时未选各行全为零，所得矩阵 $R$ 符合行简化阶梯形的定义。

> 续见 proofs/imp.rref-unique.2.md
