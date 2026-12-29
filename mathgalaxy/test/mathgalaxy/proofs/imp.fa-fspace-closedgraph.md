# 乘积完备不变距离与图像的第一投影
`imp.fa-fspace-closedgraph` · 推出 · strong 边 · 根 `../`

`def.f-space` F 空间与 Fréchet 空间 + `def.topological-vector-space` 拓扑向量空间 + `def.product-topology` 积拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.open-mapping-f-space` F 空间开映射定理 + `def.closed-set` 闭集与闭包 + `def.homeomorphism` 同胚 + `thm.baire` Baire 纲定理 → `thm.closed-graph-f-space` F 空间闭图像定理

若 $T$ 连续，则 $(x,y)\mapsto y-Tx$ 连续，因 $Y$ Hausdorff，$G(T)$ 是闭单点 $\{0\}$ 的逆像。反过来，取 $X,Y$ 的完备平移不变距离 $d_X,d_Y$。在 $X\times Y$ 上定义
$d((x_1,y_1),(x_2,y_2))=d_X(x_1,x_2)+d_Y(y_1,y_2).$
该距离平移不变，由两个坐标距离的最大值与和的互相估计可知诱导积拓扑。乘积中的 Cauchy 列分别在两坐标是 Cauchy 列，坐标极限存在且在

> 续见 proofs/imp.fa-fspace-closedgraph.2.md
