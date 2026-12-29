# 用唯一非平凡开集检验分离性和道路连续性
`imp.sierpinski-properties` · 推出 · strong 边 · 根 `../`

`def.t0-space` T0 空间 + `def.t1-space` T1 空间 + `def.path-connected` 道路连通 + `def.connected` 连通与连通分量 → `ex.sierpinski-space` Sierpiński 空间

开集 $\{1\}$ 含 $1$ 而不含 $0$，但每个含 $0$ 的开集也含 $1$。这说明 $T_0$ 不蕴含 $T_1$。按 $0<1$ 排序，开集正好是上集，即对任意 $x,y$，若 $x\in U$ 且 $x\le y$，则 $y\in U$。

定义 $\gamma:[0,1]\to S$ 在 $t<1/2$ 时取 $1$，在 $t\ge1/2$ 时取 $0$。由于 $\gamma^{-1}(\{1\})=[0,1/2)$ 相对开，$\gamma$ 是从 $1$ 到 $0$ 的道路。反向走一遍得到从 $0$ 到 $1$ 的道路，故空间道路连通。它也连通，因为任意两个非空开集都含 $1$。
