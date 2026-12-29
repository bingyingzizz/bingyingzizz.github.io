# 由稠密点或可数子覆盖构造小球基
`imp.metric-countability` · 推出 · strong 边 · 根 `../`

`prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `def.metric-space` 距离空间 + `def.separable-space` 可分空间 + `def.lindelof-space` Lindelöf 空间 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 → `prop.metric-countability` 度量空间的三种可数性

第二可数推出另两项由 `prop.second-countable-consequences` 得到。若有至多可数的稠密集，则对每个正整数 $n$，以稠密点为中心、半径为 $1/n$ 的球给出至多可数的覆盖。若有 Lindelöf 性，则按可数选择为每个 $n$ 取定全体半径 $1/n$ 的球的一个至多可数子覆盖。无论哪种情形，由 `prop.countable-union`，各级覆盖合并后仍是至多可数族。给定开集内一点 $x$，取 $r>0$ 使 $B(x,r)$ 含于此开集，再取正整数 $n$ 使 $2/n<r$。该级覆盖中有球 $B(y,1/n)$ 含 $x$。对其中任一点 $z$，由三角不等式，

> 续见 proofs/imp.metric-countability.2.md
