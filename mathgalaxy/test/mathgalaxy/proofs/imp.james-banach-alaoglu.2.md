# 弱紧性给出最大值，反向用尾部凸组合构造无法达到范数的泛函
`imp.james-banach-alaoglu` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `prop.reflexive-weak-compact` 自反性与闭单位球的弱紧性 + `lem.james-separation` 非自反空间中的三角分离列 + `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试 + `prop.convex-hull-combinations` 凸包的有限凸组合刻画 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `prop.dual-complete` 连续对偶空间完备 + `thm.geometric-series` 几何级数 + `def.weak-topology` 弱拓扑 + `def.dependent-choice` 依赖选择原理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.dual-banach` 连续对偶空间 → `thm.james` James 定理

小于 $M-1/n$ 的开集随 $n$ 递增并覆盖球，有限子覆盖给出严格小于 $M$ 的上界，矛盾。球在模为一的标量作用下不变，所以此最大值等于 $\sup_{x\in B_X}|\varphi(x)|=\|\varphi\|$。在最大点，$|\varphi(x)|\le\|\varphi\|$ 又迫使 

> 续见 proofs/imp.james-banach-alaoglu.3.md
