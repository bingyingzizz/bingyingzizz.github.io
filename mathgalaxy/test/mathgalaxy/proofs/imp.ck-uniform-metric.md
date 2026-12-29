# 连续映射空间的一致度量
`imp.ck-uniform-metric` · 推出 · strong 边 · 根 `../`

`def.ck-space` C(K,E) + `def.metric-space` 距离空间 + `def.compact` 紧 + `def.continuous-map` 连续映射 + `def.uniform-convergence` 一致收敛 + `def.norm` 范数 → `prop.ck-uniform-metric` 连续映射空间的一致度量

空定义域时按约定距离为零，结论成立。否则由三角不等式，
$$|d(f(x),g(x))-d(f(y),g(y))|\le d(f(x),f(y))+d(g(x),g(y)),$$
故左边所比较的距离函数连续。其值小于正整数 $n$ 的开集递增并覆盖 $K$，有限子覆盖给出统一上界。逐点三角不等式取上确界即得度量三角不等式，对称性显然，距离为零等价于逐点相等。
若 $\Delta(f_n,f)<\varepsilon$，则每一点的距离都小于 $\varepsilon$。反之，若各点距离均小于 $\varepsilon/2$，则上确界至多 $\varepsilon/2<\varepsilon$，故两种收敛等价。赋范情形下 $\|f\|_\infty=\Delta(f,0)$，齐次性由逐点齐次性得到，三角不等式由逐点估计后取上确界得到。
