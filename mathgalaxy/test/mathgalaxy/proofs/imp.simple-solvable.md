# 先排除非平凡换位子群，再检查循环群的阶
`imp.simple-solvable` · 推出 · strong 边 · 根 `../`

`prop.derived-series-solvability` 可解性的导出列判据 + `prop.commutator-quotient-criterion` 交换商与换位子群 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.order-of-power` 幂的阶与循环群的生成元 + `def.simple-group` 单群 + `def.solvable-group` 可解群 + `def.derived-series` 导出列 → `prop.simple-solvable` 可解单群恰为素数阶循环群

若 $G$ 可解，由导出列判据，其换位子群不能等于 $G$，否则导出列恒为非平凡群 $G$。由交换商判据，换位子群正规。由单性，它只能是平凡子群，故 $G$ 交换。

> 续见 proofs/imp.simple-solvable.2.md
