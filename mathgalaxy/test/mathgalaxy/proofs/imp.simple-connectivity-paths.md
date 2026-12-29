# 拼接反向道路比较同端点的道路类
`imp.simple-connectivity-paths` · 推出 · strong 边 · 根 `../`

`lem.path-product` 道路拼接的算律 + `prop.simply-connected-basepoint` 单连通与基点无关 + `def.fundamental-group` 基本群 → `prop.simply-connected-paths` 单连通的道路同伦判据

设空间非空且道路连通。由 `prop.simply-connected-basepoint` 可把某个基点处的平凡性传到每个基点。按基本群的定义，这恰指每条闭道路都固定端点同伦于相应的常值道路。若 $\alpha,\beta$ 有相同的起点和相同的终点，则 $\alpha*\bar\beta$ 是闭道路。其类为单位元时，在右边拼接 $\beta$，由道路类的结合律、逆元律和单位律得 $[\alpha]=[\beta]$。反之，将任一闭道路与其基点处的常值道路比较，就得到基本群平凡。
