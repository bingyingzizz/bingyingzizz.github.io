# T₁ 空间的等价判据　`prop.t1-criteria`
单点、有限集与开邻域刻画 $T_1$
layer 5 · 命题 · 分离公理 · 拓扑学
[在星图里打开](../#n=prop.t1-criteria)　·　[节点索引](../index.md)

所属主题 · [T1 空间](./def.t1-space.md)

对拓扑空间 $X$，以下条件等价：

1. $X$ 满足 $T_1$，即每个单点集都是闭集；
2. 每个有限子集都是闭集；
3. 任意两个不同点各有不含对方的开邻域；
4. 每点的全体开邻域之交恰为该点组成的单点集。

## 为什么成立（入边，证明在 proofs/）
- [`def.t1-space`](../nodes/def.t1-space.md) T1 空间 + [`def.closed-set`](../nodes/def.closed-set.md) 闭集与闭包 + [`prop.closed-closure-laws`](../nodes/prop.closed-closure-laws.md) 闭集运算与闭包的邻域判据：取单点的补集并比较开邻域　[proofs/imp.t1-criteria.md](../proofs/imp.t1-criteria.md)

- …另有入边，续页见 [第 2 页](./prop.t1-criteria.2.md)

refs: Munkres, Topology, §17

引用：`prop.t1-criteria`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
