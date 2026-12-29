# 用射线奇偶性和内对角线归纳分离内外区域
`imp.jordan-polygon-diagonal` · 推出 · strong 边 · 根 `../`

`lem.polygon-diagonal` 简单多边形的对角线 + `prop.connected-components` 连通分量的极大性与划分 + `prop.connected-image-closure` 连通的像与闭包 → `thm.jordan-polygon` 多边形 Jordan 定理

**排除重叠。** 取一条穿过 $A$ 且不经过顶点的水平线，从最左端走来第一次遇到的边界点必在原边上，因为 $d$ 的内部在 $A$ 中。设首次遇到的是 $P_1\setminus d$ 上的点，则此点在 $P_2$ 的偶数侧。整条开弧 $P_1\setminus d$ 连通且不碰 $P_2$，故全在该偶数侧。于是 $A_2$ 不碰 $P_1$，由其连通性和对角线旁的取值知 $\Phi_1$ 在 $A_2$ 上恒为零。因此 $A_1,A_2$ 不交。开集 $A_1$ 也不能碰 $\partial A_2=P_2$，否则必碰 $A_2$。由奇偶公式遂有
$$A=A_1\sqcup(d\setminus\{a,b\})\sqcup A_2.$$
将开对角线分别添入 $A_1,A_2$，得到的集合均介于原连通集及其闭包之间，故仍连通。两集合在开对角线上相交，故

> 续见 proofs/imp.jordan-polygon-diagonal.5.md
