# 弱紧性给出最大值，反向用尾部凸组合构造无法达到范数的泛函
`imp.james-banach-alaoglu` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `prop.reflexive-weak-compact` 自反性与闭单位球的弱紧性 + `lem.james-separation` 非自反空间中的三角分离列 + `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试 + `prop.convex-hull-combinations` 凸包的有限凸组合刻画 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `prop.dual-complete` 连续对偶空间完备 + `thm.geometric-series` 几何级数 + `def.weak-topology` 弱拓扑 + `def.dependent-choice` 依赖选择原理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.dual-banach` 连续对偶空间 → `thm.james` James 定理

**构造泛函。** 由 `thm.banach-alaoglu` 及 `prop.compact-fip`，取 $z$ 属于每个 $\{g_j:j\ge n\}$ 的弱星闭包。因 $g_j\in C_j$，有 $z\in K$。令 $P_n=\sum_{i=1}^n b_i(g_i-z)$，$P_0=0$。在抽取引理中取 $v=\sum_{i=1}^n b_i g_i$ 和 $t=\sum_{i=1}^n b_i$

> 续见 proofs/imp.james-banach-alaoglu.14.md
