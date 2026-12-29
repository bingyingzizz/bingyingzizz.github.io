# 写成闭等值集之交
`imp.inverse-limit-closed-compact` · 推出 · strong 边 · 根 `../`

`thm.tykhonov` Tychonoff 定理 + `def.product-topology` 积拓扑 + `def.hausdorff` Hausdorff 空间 + `def.inverse-limit-sets` 集合的有向逆向极限 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.inverse-limit-closed-compact` 逆极限在乘积中闭

转移映射是同态，故相容族对乘法与取逆封闭，逆极限是子群。

对每对 $i\le j$，令 $E_{ij}=\{x:f_{ij}(x_j)=x_i\}$。若 $x\notin E_{ij}$，则 $f_{ij}(x_j)\ne x_i$，在 Hausdorff 空间 $G_i$ 中取这两点的不交开邻域 $U,V$。映射 $x\mapsto f_{ij}(x_j)$ 与 $x\mapsto x_i$ 都连续，$U,V$ 的原像之交是 $x$ 的开邻域，且与 $E_{ij}$ 不交。所以 $E_{ij}$ 闭。逆极限是全部 $E_{ij}$ 之交，由 `prop.closed-closure-laws` 知它闭。

若各 $G_i$ 紧，由 Tychonoff 定理乘积紧，由 `prop.compact-basic-operations`，其闭子空间 $\varprojlim G_i$ 仍紧。∎
