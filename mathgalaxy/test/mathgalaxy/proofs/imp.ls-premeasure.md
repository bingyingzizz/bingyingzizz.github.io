# 有限不交区间上的可数可加性
`imp.ls-premeasure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `def.fundamental-class` 基本类 + `prop.fundamental-class-ring` 基本类生成的集合环 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.ls-premeasure` 半开区间增量给出的预测度

**环与有限可加性。** 半开区间连同空集构成基本类：交仍在其中，而差至多分成两段。由 `prop.fundamental-class-ring`，有限不交并构成集合环 $\mathfrak A$。令
$$\mu_0\left(\bigsqcup_{j=1}^n(a_j,b_j]\right)=\sum_{j=1}^n(F(b_j)-F(a_j)).$$
空并取零。插入分点时相邻增量相加还原原增量，两种分解可按全部端点同时细分，故定义无关。递增性给出非负性，拼接分解给出有限可加性，因此也有单调性和有限次可加不等式。

> 续见 proofs/imp.ls-premeasure.2.md
