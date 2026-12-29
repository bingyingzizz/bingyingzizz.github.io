# 以去心圆盘上的同伦比较换图和包含
`imp.biholomorphic-orientation` · 推出 · strong 边 · 根 `../`

`def.biholomorphic` 双全纯映射 + `def.topological-orientability` 拓扑可定向性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 → `lem.biholomorphic-orientation` 双全纯换图保持局部定向

圆盘与复平面均可缩，故由 `cor.contractible-pair-homology`，从相对二阶同调到去心空间一阶同调的连接同态都是同构。由 `prop.relative-homology-functoriality`，它与映射诱导的同态可交换，所以 $f$ 与包含映射在局部二阶同调上也诱导相同的映射。用上述切除同构识别两张坐标图和小圆盘的局部群后，换图诱导恒等，因而保持标准生成元。
