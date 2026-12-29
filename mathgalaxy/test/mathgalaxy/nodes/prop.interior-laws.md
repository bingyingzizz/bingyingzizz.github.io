# 内部与闭包的对偶　`prop.interior-laws`
内部的极大性、取补对偶与有限交
layer 5 · 命题 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=prop.interior-laws)　·　[节点索引](../index.md)

所属主题 · [内部](./def.interior.md)

设 $A,B\subseteq X$，其中 $X$ 是拓扑空间。$\mathring A$ 是含于 $A$ 的最大开集，故 $A$ 开当且仅当 $\mathring A=A$。并且

$$X\setminus\mathring A=\overline{X\setminus A},\quad \partial A=\overline A\cap\overline{X\setminus A},$$

$$\operatorname{Int}(A\cap B)=\mathring A\cap\mathring B.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.interior`](../nodes/def.interior.md) 内部 + [`def.closed-set`](../nodes/def.closed-set.md) 闭集与闭包 + [`def.topology`](../nodes/def.topology.md) 拓扑空间与开集：取补将最大开子集化为最小闭超集　[proofs/imp.interior-laws.md](../proofs/imp.interior-laws.md)

- …另有入边，续页见 [第 2 页](./prop.interior-laws.2.md)

refs: Munkres, Topology, §17

引用：`prop.interior-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
