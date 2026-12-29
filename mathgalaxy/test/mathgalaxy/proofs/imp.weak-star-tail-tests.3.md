# 把可数个范数测试逐一固定在阈值的同一侧
`imp.weak-star-tail-tests` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `def.dual-banach` 连续对偶空间 + `def.dependent-choice` 依赖选择原理 + `prop.at-most-countable-criteria` 至多可数集的判据 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 + `thm.real-ordered-field` ℝ 是完备有序域 → `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试

若所有 $h\in K$ 都满足 $\|v-th\|\le q$，则保留该列。否则取 $h\in K$ 使 $\|v-th\|>q$。由 `def.dual-banach` 中的范数定义可取 $x\in B_X$（必要时乘以模为一的标量，使取值实且非负）和实数 $q^{\prime}>q$ 使 $\operatorname{Re}(v-th)(x)>q^{\prime}$。必有无穷多个 $f_j$ 满足同一严格不等式，否则某个尾部会落在相反的闭半空间内。由于求值映射 $h\mapsto h(x)$ 弱星连续，这个半空间弱星闭且凸，因而也含有该尾部的弱星闭凸包，

> 续见 proofs/imp.weak-star-tail-tests.4.md
