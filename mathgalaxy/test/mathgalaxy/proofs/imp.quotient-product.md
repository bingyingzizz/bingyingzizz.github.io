# 沿紧邻域用有限子覆盖构造商空间中的开集
`imp.quotient-product` · 推出 · strong 边 · 根 `../`

`def.quotient-topology` 商拓扑 + `def.product-topology` 积拓扑 + `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `prop.product-continuity` 积拓扑的坐标判据 → `thm.quotient-product` 商映射与局部紧空间作积

积映射连续且满。设 $W=(q\times\mathrm{id})^{-1}(U)$ 开，$(y,z)\in U$。取 $q(x)=y$。由积拓扑及局部紧 Hausdorff 空间的紧邻域基，选 $z$ 的紧邻域 $K$ 使 $\{x\}\times K\subseteq W$。令 $V=\{y^\prime:\{y^\prime\}\times K\subseteq U\}$。则 $y\in V$。每个 $x^\prime\in q^{-1}(V)$ 满足 $\{x^\prime\}\times K\subseteq W$，用开矩形覆盖该紧片，取有限子覆盖并交其第一因子得 $x^\prime$ 的开邻域，仍含于 $q^{-1}(V)$。因此 $q^{-1}(V)$ 开，商性给出 $V$ 开。于是 $V\times\operatorname{int}K$ 是所求开邻域，故 $U$ 开。
