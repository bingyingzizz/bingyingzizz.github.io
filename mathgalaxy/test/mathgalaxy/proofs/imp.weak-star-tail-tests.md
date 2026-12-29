# 把可数个范数测试逐一固定在阈值的同一侧
`imp.weak-star-tail-tests` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `def.dual-banach` 连续对偶空间 + `def.dependent-choice` 依赖选择原理 + `prop.at-most-countable-criteria` 至多可数集的判据 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 + `thm.real-ordered-field` ℝ 是完备有序域 → `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试

用分子、正分母编码有理数。由两个可数集的积与可数并的计数规则，有限长的下标和有理系数列表只有可数种，故可枚举所有有理系数的 $v$ 与有理数 $t,q$ 组成的三元组。每一步都用当前子列重算 $K$。由 `thm.banach-alaoglu`，对偶单位球弱星紧。每个尾部凸包的弱星闭包都留在球内，因为球由所有 $|h(x)|\le1$（$x\in B_X$）限定，是弱星闭集。这些非空闭集递减，故由 `prop.compact-fip`，$K$ 非空。取子列只会

> 续见 proofs/imp.weak-star-tail-tests.2.md
