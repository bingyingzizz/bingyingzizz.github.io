# 一致度量的完备性来自 $E$ 的完备性
`imp.fa-ck-banach` · 推出 · strong 边 · 根 `../`

`def.ck-space` C(K,E) + `def.complete` 完备 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 → `thm.ck-complete` C(K,E) 完备

固定 $x\in K$。先选 $n$ 使每点的误差都小于 $\varepsilon/3$，再由 $f_n$ 连续取 $x$ 的邻域，使其中每个 $y$ 都满足 $d(f_n(x),f_n(y))<\varepsilon/3$。由三角不等式，$d(f(x),f(y))<\varepsilon$。于是 $f\in C(K,E)$，对前面的统一估计取上确界，得到 $\Delta(f_n,f)\to0$。若 $E$ 是 Banach 空间，一致度量由一致范数诱导，故所得赋范空间也完备。

> 先逐点取极限，再利用与点无关的误差界证明连续性。确认极限函数仍在连续映射空间中后，就得到该空间内的收敛。
