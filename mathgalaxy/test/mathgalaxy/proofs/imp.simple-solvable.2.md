# 先排除非平凡换位子群，再检查循环群的阶
`imp.simple-solvable` · 推出 · strong 边 · 根 `../`

`prop.derived-series-solvability` 可解性的导出列判据 + `prop.commutator-quotient-criterion` 交换商与换位子群 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.order-of-power` 幂的阶与循环群的生成元 + `def.simple-group` 单群 + `def.solvable-group` 可解群 + `def.derived-series` 导出列 → `prop.simple-solvable` 可解单群恰为素数阶循环群

交换群的每个子群都正规。若它是单群，取 $g\ne e$，则 $\langle g\rangle=G$。若 $g$ 是无穷阶，由循环群的分类，$\langle g^2\rangle$ 对应于整数加法群的非平凡真子群 $2\mathbb Z$。若阶为合数 $n$，取满足 $1<d<n$ 的正因子 $d$，则由幂的阶公式，$\langle g^d\rangle$ 的阶为 $n/d$，也是非平凡真子群。两种情形都矛盾，故阶为素数。

素数阶循环群交换，取一步列 $\{e\}\trianglelefteq G$ 就得到交换商，故可解。
