# 对中心商归纳，再用可解群的扩张封闭性
`imp.finite-p-group-solvable` · 推出 · strong 边 · 根 `../`

`thm.lagrange` Lagrange 定理 + `cor.p-group-center` 非平凡有限 p 群的中心非平凡 + `thm.solvable-quotients` 可解群的子群、商群与扩张 + `def.solvable-group` 可解群 + `def.centralizer` 中心化子 + `thm.induction` 归纳原理与递推定义 → `cor.finite-p-group-solvable` 有限 p-群可解

对 $|G|$ 归纳。平凡群可解。设 $G\ne\{e\}$，则其中心 $Z$ 非平凡。$Z$ 交换，故可解。由 Lagrange 定理，$|G/Z|=|G|/|Z|$ 仍为 $p$ 的幂，且严格小于 $|G|$。故 $G/Z$ 由归纳假设可解。由可解性的扩张封闭性，$G$ 可解。 ∎
