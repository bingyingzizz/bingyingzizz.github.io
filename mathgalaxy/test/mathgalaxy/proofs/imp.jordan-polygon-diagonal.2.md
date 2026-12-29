# 用射线奇偶性和内对角线归纳分离内外区域
`imp.jordan-polygon-diagonal` · 推出 · strong 边 · 根 `../`

`lem.polygon-diagonal` 简单多边形的对角线 + `prop.connected-components` 连通分量的极大性与划分 + `prop.connected-image-closure` 连通的像与闭包 → `thm.jordan-polygon` 多边形 Jordan 定理

取足够小的圆盘，在边的相对内部点附近只见一条直径，在顶点附近只见两条半径。每个圆盘被分为两个连通扇区，沿横线穿过一条边恰改变一次奇偶性，故两个扇区分别属于 $A=\{\Phi=1\}$ 和 $B=\{\Phi=0\}$。于是 $A,B$ 是非空开集，公共边界都是 $P$，且 $A=\operatorname{int}K$。包含整个多边形的大闭圆盘外道路连通，其中极左的点奇偶值为零，所以 $A$ 有界，$B$ 无界。

> 续见 proofs/imp.jordan-polygon-diagonal.3.md
