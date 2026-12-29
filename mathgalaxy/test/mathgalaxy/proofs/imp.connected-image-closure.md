# 拉回像的分离，限制闭包的分离
`imp.connected-image-closure` · 推出 · strong 边 · 根 `../`

`def.connected` 连通与连通分量 + `def.continuous-map` 连续映射 + `def.subspace-topology` 子空间拓扑 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.connected-image-closure` 连通的像与闭包

若连续像有两个不交的非空相对开集组成的分离，把映射的陪域限制为像后，两块的原像给出定义域的分离，矛盾。又 $B$ 的任一非空相对开集可写成 $B\cap U$，其中 $U$ 在原空间中开。取其中一点，它在 $A$ 的闭包中，由 `prop.closed-closure-laws` 知 $U$ 与 $A$ 相交，故 $A$ 在 $B$ 中稠密，因而若 $B$ 有分离，两块与 $A$ 的交都非空，且会给出 $A$ 的分离，同样矛盾。∎
