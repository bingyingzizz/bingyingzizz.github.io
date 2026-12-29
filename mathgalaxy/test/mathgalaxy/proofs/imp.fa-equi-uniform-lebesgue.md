# 用 Lebesgue 数选取全体函数共用的距离尺度
`imp.fa-equi-uniform-lebesgue` · 推出 · strong 边 · 根 `../`

`def.equicontinuous` 等度连续 + `lem.lebesgue-number` Lebesgue 数引理 + `def.uniformly-equicontinuous` 一致等度连续 → `thm.equicontinuous-uniform` 等度连续与一致等度连续

空空间上结论自动成立。否则给定 $\varepsilon>0$，由等度连续性，对每个 $a\in K$ 取开邻域 $U_a$，使得对每个 $f\in\mathcal H$ 和 $z\in U_a$ 都有 $d(f(z),f(a))<\varepsilon/2$。

由 Lebesgue 数引理，覆盖 $(U_a)_{a\in K}$ 有 Lebesgue 数 $\lambda>0$。若 $\delta(x,y)<\lambda$，则 $\{x,y\}$ 的直径小于 $\lambda$，故两点同属某个 $U_a$。于是对每个 $f\in\mathcal H$ 都有 $d(f(x),f(y))\le d(f(x),f(a))+d(f(a),f(y))<\varepsilon$。

> 与主证明共用两步：先由等度连续在每点取全族共用的邻域，再经中心点用三角不等式。不同之处只在统一半径的来源，这里直接调用 Lebesgue 数引理。
