# 弱紧性给出最大值，反向用尾部凸组合构造无法达到范数的泛函
`imp.james-banach-alaoglu` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `prop.reflexive-weak-compact` 自反性与闭单位球的弱紧性 + `lem.james-separation` 非自反空间中的三角分离列 + `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试 + `prop.convex-hull-combinations` 凸包的有限凸组合刻画 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `prop.dual-complete` 连续对偶空间完备 + `thm.geometric-series` 几何级数 + `def.weak-topology` 弱拓扑 + `def.dependent-choice` 依赖选择原理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.dual-banach` 连续对偶空间 → `thm.james` James 定理

这些范数构成非空且有下界的实数集，由确界原理，$I$ 存在。首步有 $I\ge cb_1>sb_1$。记 $\Delta=I-\|S\|-sb>0$，选 $g_n$ 使 $\|S_n\|<I+d\Delta/(2b)$。由下确界定义有 $\|S_n\|\ge I$，故 $\|S_n\|>\|S_{n-1}\|+sb_n$。任取 $u\in C_{n+1}$，将

> 续见 proofs/imp.james-banach-alaoglu.11.md
