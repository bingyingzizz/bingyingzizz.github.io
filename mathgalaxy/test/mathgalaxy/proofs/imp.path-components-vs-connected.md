# 沿道路检验分离，再在每点取小开集
`imp.path-components-vs-connected` · 推出 · strong 边 · 根 `../`

`prop.path-components` 道路可达关系与分支的极大性 + `prop.connected-components` 连通分量的极大性与划分 + `def.locally-path-connected` 局部道路连通 + `prop.continuous-composition` 连续映射的复合 + `thm.ivt` 介值定理 → `prop.path-components-vs-connected` 道路分支与连通分量

先取一个道路连通分支 $P$。若 $P$ 是两个非空不交相对开集的并，在两块上分别取值 $0,1$ 就得到连续实函数。由 `prop.path-components`，可在 $P$ 内取连接两块的道路。由 `prop.continuous-composition`，函数与道路复合后在 $[0,1]$ 上连续，端点值为 $0,1$，却不取值 $1/2$，与介值定理矛盾。因此 $P$ 连通。由 `prop.connected-components`，它包含在唯一的连通分量 $C$ 中。

> 续见 proofs/imp.path-components-vs-connected.2.md
