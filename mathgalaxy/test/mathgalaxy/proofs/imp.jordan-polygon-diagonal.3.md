# 用射线奇偶性和内对角线归纳分离内外区域
`imp.jordan-polygon-diagonal` · 推出 · strong 边 · 根 `../`

`lem.polygon-diagonal` 简单多边形的对角线 + `prop.connected-components` 连通分量的极大性与划分 + `prop.connected-image-closure` 连通的像与闭包 → `thm.jordan-polygon` 多边形 Jordan 定理

**奇数区域的归纳。** 对三角形，非顶点高度的水平线若穿过内部，恰在两条边之间取奇值，故 $A$ 为开三角形，连通。若有至少四个顶点，取内对角线 $d=[a,b]$，将原边界的两条弧分别与 $d$ 合成简单闭多边形 $P_1,P_2$。它们各少于原顶点数。记奇数区域为 $A_i$，按归纳假设均连通，且边界是 $P_i$。在 $P\cup d$ 之外有
$$\Phi=\Phi_1+\Phi_2\pmod 2,$$
因为对角线被计了两次，特殊高度由局部常值延拓。特别地，在 $d$ 的内部点附近，原奇偶值为 $1$，故对角线两侧分别属于 $A_1,A_2$。

> 续见 proofs/imp.jordan-polygon-diagonal.4.md
