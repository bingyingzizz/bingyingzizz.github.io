# 先在离散稠密子集上求闭包，再沿收缩拉回
`imp.stonean-free-retract` · 推出 · strong 边 · 根 `../`

`def.stonean-space` Stonean 空间 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间

**自由情形。** 由 `prop.free-chaus-clopen`，$D$ 的子集 $A$ 与 $\beta D$ 的闭开子集 $\overline A$ 一一对应，逆映射为 $U\mapsto U\cap D$。取 $U=\beta D$ 得 $\overline D=\beta D$，即 $D$ 稠密。设 $U$ 是 $\beta D$ 的开集。对 $x\in U$ 和 $x$ 的任意开邻域 $N$，非空开集 $U\cap N$ 与 $D$ 相交，所以 $x\in\overline{U\cap D}$。于是 $\overline U=\overline{U\cap D}$，它是闭开集。所以 $\beta D$ 是 Stonean 空间。

> 续见 proofs/imp.stonean-free-retract.2.md
