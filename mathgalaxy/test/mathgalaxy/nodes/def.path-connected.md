# 道路连通　`def.path-connected`
道路连通与道路连通分支
layer 16 · 定义 · 基本群 · 拓扑学
[在星图里打开](../#n=def.path-connected)　·　[节点索引](../index.md)

相关性质与结果 · [道路可达关系与分支的极大性](./prop.path-components.md)

设 $X$ 是拓扑空间。若任意 $x,y\in X$ 都有一条道路 $\gamma:[0,1]\to X$ 满足 $\gamma(0)=x$、$\gamma(1)=y$，就称 $X$ **道路连通**（也称**路径连通**）。道路只要求连续，允许经过同一点多次。

记 $x\sim y$ 表示存在这样的道路。所有与 $x$ 可由道路相连的点组成经过 $x$ 的**道路连通分支**，全体分支之集记作 $\pi_0(X)$。分支的极大性见 `prop.path-components`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.path-connected.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.path-connected.3.md)

refs: Munkres, Topology (2nd ed.), §§24–25, Theorem 25.2；Hatcher, Algebraic Topology, §1.1

> 说明见 `notes/def.path-connected.md`

引用：`def.path-connected`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
