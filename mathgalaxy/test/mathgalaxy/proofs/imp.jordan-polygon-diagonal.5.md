# 用射线奇偶性和内对角线归纳分离内外区域
`imp.jordan-polygon-diagonal` · 推出 · strong 边 · 根 `../`

`lem.polygon-diagonal` 简单多边形的对角线 + `prop.connected-components` 连通分量的极大性与划分 + `prop.connected-image-closure` 连通的像与闭包 → `thm.jordan-polygon` 多边形 Jordan 定理

此并连通。取闭包还得到两个闭子区域覆盖 $K$ 且只沿 $d$ 相交。逐次切分至三角形便给出内部不重叠的剖分；因子多边形顶点数之和为 $n+2$，三角形总数为 $n-2$。

> 续见 proofs/imp.jordan-polygon-diagonal.6.md
