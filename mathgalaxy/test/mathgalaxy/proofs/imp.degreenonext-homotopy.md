# 同伦不变性：延拓存在则度为 0
`imp.degreenonext-homotopy` · 推出 · strong 边 · 根 `../`

`prop.degree-laws` 度的基本性质 → `thm.degree-nonextendable` 度非零的映射不能延拓到球

令 $H(x,t)=F((1-t)x)$。因为 $x\in S^{n-1}$、$0\le t\le1$，点 $(1-t)x$ 始终在闭球内。于是 $H$ 连续，且 $H(x,0)=f(x)$、$H(x,1)=F(0)$。由`prop.degree-laws`，两端映射的度相等，常值映射的度为零，即 $\deg f=0$。

闭球到边界球面的收缩映射是恒等映射的连续延拓。恒等映射的度为 $1$，故这样的收缩不存在。
