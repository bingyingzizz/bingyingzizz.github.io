# 限制度量与子空间拓扑　`prop.metric-subspace-topology`
限制度量诱导子空间拓扑
layer 21 · 命题 · 度量空间 · 拓扑学
[在星图里打开](../#n=prop.metric-subspace-topology)　·　[节点索引](../index.md)

所属主题 · [距离空间](./def.metric-space.md)

设 $(X,d)$ 是度量空间，$A\subseteq X$。把 $d$ 限制到 $A\times A$，得到 $A$ 上的距离 $d|_A$。它诱导的拓扑等于 $A$ 作为 $X$ 的子集所得的子空间拓扑。特别地，$A$ 是 $X$ 的紧集，当且仅当度量空间 $(A,d|_A)$ 紧。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.metric-subspace-topology.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.metric-subspace-topology.4.md)

refs: Munkres, Topology, §21

## 说明
以 $a\in A$ 为中心的两种开球满足 $B_A(a,r)=A\cap B_X(a,r)$，前者未必是 $X$ 中的开集。例如在 $X=\mathbb R$ 的子集 $A=[0,1]$ 中，$B_A(0,1/2)=[0,1/2)$。

引用：`prop.metric-subspace-topology`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
