# 用求值映射嵌入，反向用有限个坐标分离
`imp.tychonoff-cube` · 推出 · strong 边 · 根 `../`

`def.completely-regular-space` 完全正则空间 + `def.product-topology` 积拓扑 + `def.subspace-topology` 子空间拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.subspace-continuity` 子空间拓扑的映射判据 → `prop.tychonoff-cube` 完全正则空间的方体嵌入判据

设 $X$ 完全正则。令 $I$ 为所有连续函数 $X\to[0,1]$ 的集合，取 $e(x)=(f(x))_{f\in I}$。由 `prop.product-continuity`，$e$ 连续。若 $x\ne y$，则 $\{y\}$ 是不含 $x$ 的闭集，有 $f\in I$ 满足 $f(x)=0$、$f(y)=1$，故 $e$ 是单射。

设 $U$ 是开集，$x\in U$。取 $f\in I$ 使 $f(x)=0$ 且 $f$ 在 $X\setminus U$ 上恒为一。方体中第 $f$ 个坐标小于 $1/2$ 的点组成开集，它与 $e(X)$ 的交含 $e(x)$。若 $e(z)$ 属于这个交，则 $f(z)<1/2$，故 $z\in U$。因此 $e(U)$ 是 $e(X)$ 的相对开集，$e$ 是到像的同胚。

> 续见 proofs/imp.tychonoff-cube.2.md
