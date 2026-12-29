# 有限不交区间上的可数可加性
`imp.ls-premeasure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `def.fundamental-class` 基本类 + `prop.fundamental-class-ring` 基本类生成的集合环 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.ls-premeasure` 半开区间增量给出的预测度

**推广到环。** 若 $A=\bigsqcup_j A_j$ 且各集合均属此环，将 $A$ 与各 $A_j$ 分别分成有限个不交区间。把右边各段与左边每段相交，去掉空交。对左边每段应用区间的可数可加性，按右边的集合重新归组，每组由有限可加性得到 $\mu_0(A_j)$。各项非负，故归组合法，得到 $\mu_0(A)=\sum_j\mu_0(A_j)$。
