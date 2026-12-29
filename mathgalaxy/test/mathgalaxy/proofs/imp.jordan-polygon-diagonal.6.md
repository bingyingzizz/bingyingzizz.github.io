# 用射线奇偶性和内对角线归纳分离内外区域
`imp.jordan-polygon-diagonal` · 推出 · strong 边 · 根 `../`

`lem.polygon-diagonal` 简单多边形的对角线 + `prop.connected-components` 连通分量的极大性与划分 + `prop.connected-image-closure` 连通的像与闭包 → `thm.jordan-polygon` 多边形 Jordan 定理

**偶数区域。** 对每个 $p\in P$，小圆盘内的偶数侧扇区连通，故属于 $B$ 的某一个分量。这个分量不随圆盘缩小而变，且沿 $P$ 局部不变，因为附近边界点的小圆盘可取在原盘内。由 $P$ 连通，所有偶数侧扇区都属于同一个分量。任取 $x\in B$，从 $x$ 向任一边界点作线段，到首次碰到闭集 $P$ 之前始终在 $B$ 内，最后进入该接触点的小圆盘。因此 $x$ 也在这个分量中。于是 $A,B$ 均连通，且相互分开的两个开集恰构成补集的两个分量。
