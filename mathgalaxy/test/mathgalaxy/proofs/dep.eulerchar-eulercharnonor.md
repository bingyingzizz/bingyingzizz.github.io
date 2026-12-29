# 从一个交叉帽归纳到任意多个交叉帽
`dep.eulerchar-eulercharnonor` · 推出 · strong 边 · 根 `../`

`def.nonorientable-genus` 不可定向亏格 + `ex.projective-plane` 射影平面 RP² + `prop.eulerchar-connected-sum` 连通和的 Euler 示性数 → `prop.eulerchar-nonorientable` Euler 示性数与不可定向亏格

由 `ex.projective-plane`，实射影平面的 Euler 示性数为一。由 `prop.eulerchar-connected-sum`，每加入一个射影平面，示性数改变 $1-2=-1$。更一般地，对任意加括号方式，$k$ 个因子共需 $k-1$ 次粘合，所以结果的示性数是 $k-2(k-1)=2-k$。若还有另一种表示，它也必须有 $2-\chi(S)$ 个因子，故这个数也是定义中的最小值。

> 因而交叉帽的个数不依赖于所选表示。
