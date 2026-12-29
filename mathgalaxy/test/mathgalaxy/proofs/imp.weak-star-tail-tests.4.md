# 把可数个范数测试逐一固定在阈值的同一侧
`imp.weak-star-tail-tests` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `def.dual-banach` 连续对偶空间 + `def.dependent-choice` 依赖选择原理 + `prop.at-most-countable-criteria` 至多可数集的判据 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 + `thm.real-ordered-field` ℝ 是完备有序域 → `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试

与所取 $h\in K$ 矛盾。只保留这些项，新 $K$ 上就有 $\operatorname{Re}(v-th)(x)\ge q^{\prime}$。对有限次抽取记录使用依赖选择原理，得到一列逐次细化的子列。在第 $k$ 个子列内选一项，令原下标严格递增。所得对角子列的尾部对每个指定阶段都最终包含于该阶段的子列，且原下标趋于无穷，故其 $K$ 对每个测试都一致落在阈值的同一侧。若同一有理参数的两个范数值不同，则取严格介于其间的有理阈值就与

> 续见 proofs/imp.weak-star-tail-tests.5.md
