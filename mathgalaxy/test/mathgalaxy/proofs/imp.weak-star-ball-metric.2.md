# 在稠密序列上加权求和，用统一范数界逼近各坐标
`imp.weak-star-ball-metric` · 推出 · strong 边 · 根 `../`

`def.separable-space` 可分空间 + `def.weak-star-topology` 弱*拓扑 + `thm.geometric-series` 几何级数 + `def.dual-banach` 连续对偶空间 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `thm.metric-compact-equiv` 紧的三个等价刻画 → `prop.weak-star-ball-metric` 可分空间的对偶闭单位球弱星可度量

球弱星开。
反之，给定 $x\in E$、$\varepsilon>0$，取 $\|x-x_n\|<\varepsilon/4$。若 $d(f,g)<2^{-n}\min\{1,\varepsilon/2\}$，则第 $n$ 项给出 $|(f-g)(x_n)|<\varepsilon/2$。又因 $\|f-g\|\le\|f\|+\|g\|\le2$，由算子范数的最小常数性质，$|(f-g)(x)|\le|(f-g)(x_n)|+2\|x-x_n\|<\varepsilon$。故每个求值映射都关于该度量连续，两种拓扑相同。由 Banach–Alaoglu 定理及紧度量空间的列紧性得结论。
