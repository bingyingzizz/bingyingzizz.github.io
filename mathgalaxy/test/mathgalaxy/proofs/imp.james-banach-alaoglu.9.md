# 弱紧性给出最大值，反向用尾部凸组合构造无法达到范数的泛函
`imp.james-banach-alaoglu` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `prop.reflexive-weak-compact` 自反性与闭单位球的弱紧性 + `lem.james-separation` 非自反空间中的三角分离列 + `lem.weak-star-tail-tests` 弱星闭凸包上的范数测试 + `prop.convex-hull-combinations` 凸包的有限凸组合刻画 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `prop.compact-fip` 紧性的有限交判据 + `prop.dual-complete` 连续对偶空间完备 + `thm.geometric-series` 几何级数 + `def.weak-topology` 弱拓扑 + `def.dependent-choice` 依赖选择原理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.dual-banach` 连续对偶空间 → `thm.james` James 定理

置 $b_n=2^{-n^2}$、$s=c/2$、$S_0=0$。依次取 $g_n\in C_n$ 并置 $S_n=S_{n-1}+b_n(g_n-a)$，目标是每步范数至少增加 $sb_n$。设本步 $b=b_n$、$d=b_{n+1}$、$S=S_{n-1}$，保持归纳条件

$$I=\inf_{g\in C_n}\|S+b(g-a)\|>\|S\|+sb.$$

> 续见 proofs/imp.james-banach-alaoglu.10.md
