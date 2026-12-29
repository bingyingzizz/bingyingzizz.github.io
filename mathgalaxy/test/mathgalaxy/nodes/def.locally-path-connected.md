# 局部道路连通　`def.locally-path-connected`
局部道路连通
layer 17 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.locally-path-connected)　·　[节点索引](../index.md)

若对每一点 $x\in X$ 和它的每个邻域 $U$，都存在道路连通开集 $V$ 满足 $x\in V\subseteq U$，就称拓扑空间 $X$ **局部道路连通**。

## 为什么成立（入边，证明在 proofs/）
- [`def.neighborhood-basis`](../nodes/def.neighborhood-basis.md) 邻域与邻域基：用到了定义 邻域与邻域基　[proofs/dep.locally-path-connected-uses-closed-set.md](../proofs/dep.locally-path-connected-uses-closed-set.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.locally-path-connected.3.md)

refs: R. Sharifi, Point-Set Topology, Definition 3.5.4, p. 51

- …另有入边，续页见 [第 2 页](./def.locally-path-connected.2.md)

## 说明
例如欧氏空间的开子集可取足够小的开球，球中任意两点都能用线段相连。两个不交开球的并也局部道路连通，却不道路连通。

引用：`def.locally-path-connected`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
