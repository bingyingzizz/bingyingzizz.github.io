# 弱紧性给出最大值，反向用尾部凸组合构造无法达到范数的泛函
`imp.james-banach-alaoglu` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `prop.reflexive-weak-compact` 自反性与闭单位球的弱紧性 + `lem.james-separation` 非自反空间中的三角分离列 + `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试 + `prop.convex-hull-combinations` 凸包的有限凸组合刻画 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `prop.dual-complete` 连续对偶空间完备 + `thm.geometric-series` 几何级数 + `def.weak-topology` 弱拓扑 + `def.dependent-choice` 依赖选择原理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.dual-banach` 连续对偶空间 → `thm.james` James 定理

，分别代入 $h=z$ 与 $h=a$，$\|P_n\|=\|S_n\|$。由 `prop.dual-complete`，对偶空间完备。各凸组合及其弱星聚点都属于弱星闭的对偶单位球，故 $\|g_i-z\|\le2$，又因 $b_i\le 2^{-i}$，部分和之差的范数受相应几何级数尾和的两倍

> 续见 proofs/imp.james-banach-alaoglu.15.md
