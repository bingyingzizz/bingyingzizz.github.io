# 确界的包含单调性与有向尾集
`imp.limsup-filter-basis` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.filter` 滤子 + `def.bound` 界与确界 + `def.extended-real` 扩充实数 [−∞,+∞] + `def.net` 网 + `prop.extended-real-complete-order` 扩充实数的确界完备性 → `prop.limsup-filter-basis` 上下极限可沿滤子基计算

对网，按 `def.net`，$D$ 非空且每两个指标有共同上界。每个 $T_\lambda=\{\mu\in D:\mu\ge\lambda\}$ 含 $\lambda$，而若 $\nu$ 是 $\lambda,\kappa$ 的共同上界，则 $T_\nu\subseteq T_\lambda\cap T_\kappa$。因此所有含某个尾集的 $D$ 的子集，按 `def.filter` 构成不含空集的滤子，且各尾集构成其滤子基。将前面的结果应用到该基即得两条网公式。
