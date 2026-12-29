# 在稠密序列上加权求和，用统一范数界逼近各坐标
`imp.weak-star-ball-metric` · 推出 · strong 边 · 根 `../`

`def.separable-space` 可分空间 + `def.weak-star-topology` 弱*拓扑 + `thm.geometric-series` 几何级数 + `def.dual-banach` 连续对偶空间 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `thm.metric-compact-equiv` 紧的三个等价刻画 → `prop.weak-star-ball-metric` 可分空间的对偶闭单位球弱星可度量

取稠密序列 $(x_n)_{n\ge1}$，允许重复。在球上令
$$d(f,g)=\sum_{n\ge1}2^{-n}\min\{1,|(f-g)(x_n)|\}.$$
级数有几何级数控制。截断函数 $t\mapsto\min\{1,t\}$ 在非负轴上非减且次可加，故三角不等式成立。若距离为零，两泛函在稠密集上一致，连续性使其处处相同。
固定 $f$，每个距离部分和关于 $g$ 弱星连续，且前 $N$ 项后的尾和对所有 $g$ 都不超过 $2^{-N}$。由一致极限定理，距离函数也弱星连续。于是度量开

> 续见 proofs/imp.weak-star-ball-metric.2.md
