# 有限不交区间上的可数可加性
`imp.ls-premeasure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `def.fundamental-class` 基本类 + `prop.fundamental-class-ring` 基本类生成的集合环 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.ls-premeasure` 半开区间增量给出的预测度

**区间的可数分解。** 设 $(a,b]=\bigsqcup_{j\ge1}(a_j,b_j]$。有限部分并含于原区间，对部分和取极限得
$$\sum_j(F(b_j)-F(a_j))\le F(b)-F(a).$$
反向给定 $\varepsilon>0$，由右连续性分别取 $c_j>b_j$ 和 $0<\delta<b-a$，使
$$F(c_j)<F(b_j)+2^{-j}\varepsilon,\qquad F(a+\delta)<F(a)+\varepsilon.$$
开区间 $(a_j,c_j)$ 覆盖闭有界区间 $[a+\delta,b]$。由 Heine–Borel 定理取有限子覆盖，记指标集为 $J$。改用右闭区间仍覆盖，因而
$$F(b)-F(a+\delta)\le\sum_{j\in J}(F(c_j)-F(a_j))\le\sum_j(F(b_j)-F(a_j))+\varepsilon.$$
加上左端点的误差再令 $\varepsilon\to0$，即得等号。

> 续见 proofs/imp.ls-premeasure.3.md
