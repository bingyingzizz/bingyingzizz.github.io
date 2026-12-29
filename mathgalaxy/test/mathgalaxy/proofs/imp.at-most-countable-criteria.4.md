# 逐个枚举像中的数，再按和给数对编号
`imp.at-most-countable-criteria` · 推出 · strong 边 · 根 `../`

`def.countable` 可数与不可数 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 + `prop.finite-set-laws` 有限集的基本性质 → `prop.at-most-countable-criteria` 至多可数集的判据

**给定单射的并。** 由第 1 条取单射 $j:I\to\mathbb N$。对并中每个 $x$，取满足 $x\in A_i$ 且 $j(i)$ 最小的唯一指标 $i$，令 $x\mapsto (j(i),u_i(x))$。第一坐标确定 $i$，第二坐标再确定 $x$，故这是到 $\mathbb N\times\mathbb N$ 的单射。与第 2 条的双射复合，再用第 1 条，便知并至多可数。$I=\emptyset$ 时并是空集，结论也成立。每一步都由所给的 $u_i$ 和自然数中的最小元唯一确定，没有使用选择公理。∎
