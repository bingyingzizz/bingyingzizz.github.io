# 用射线奇偶性和内对角线归纳分离内外区域
`imp.jordan-polygon-diagonal` · 推出 · strong 边 · 根 `../`

`lem.polygon-diagonal` 简单多边形的对角线 + `prop.connected-components` 连通分量的极大性与划分 + `prop.connected-image-closure` 连通的像与闭包 → `thm.jordan-polygon` 多边形 Jordan 定理

**局部两侧。** 旋转坐标使顶点高度两两不同。避开所有顶点高度时，向左的水平射线与边的交点横坐标在相邻顶点高度间连续变化，故交点数模 $2$ 在补集内局部不变。越过一个顶点高度时，对远离射线端点的该顶点，相邻两边或交换一次交点，或同时出现、消失两个交点。若顶点在射线端点右方，则两边在顶点附近均不计入。故对每个不在多边形上的端点，两侧奇偶性相同，得到补集上局部常值的 $\Phi$。

> 续见 proofs/imp.jordan-polygon-diagonal.2.md
