# 乘积完备不变距离与图像的第一投影
`imp.fa-fspace-closedgraph` · 推出 · strong 边 · 根 `../`

`def.f-space` F 空间与 Fréchet 空间 + `def.topological-vector-space` 拓扑向量空间 + `def.product-topology` 积拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.open-mapping-f-space` F 空间开映射定理 + `def.closed-set` 闭集与闭包 + `def.homeomorphism` 同胚 + `thm.baire` Baire 纲定理 → `thm.closed-graph-f-space` F 空间闭图像定理

和距离下收敛，故完备。向量运算逐坐标连续，所以乘积是 F 空间。
若 $G(T)$ 闭，因 $T$ 线性，它还是线性子空间，取限制距离，由 `prop.complete-subspace` 亦完备，于是 $G(T)$ 是 F 空间。限制第一投影 $\pi_1:G(T)\to X$，$(x,Tx)\mapsto x$，它连续、线性且双射。$X$ 是 F 空间，因完备距离而 Baire；故可由 `thm.open-mapping-f-space` 得 $\pi_1$ 开，从而

> 续见 proofs/imp.fa-fspace-closedgraph.3.md
