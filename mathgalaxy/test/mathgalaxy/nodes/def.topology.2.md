# 拓扑空间与开集　`def.topology`　·　续页（第 2 页）
[在星图里打开](../#n=def.topology)　·　第 1 页 [nodes/def.topology.md](./def.topology.md)

## 陈述（续）
设 $X$ 是集合，$\mathcal{T} \subseteq \mathcal{P}(X)$ 是 $X$ 的一族子集。$(X, \mathcal{T})$ 是一个**拓扑空间**，$\mathcal{T}$ 叫作 $X$ 上的一个**拓扑**，当且仅当：

1. **含两端**：$\emptyset \in \mathcal{T}$ 且 $X \in \mathcal{T}$；
2. **任意并封闭**：$\{ U_i \}_{i \in I} \subseteq \mathcal{T} \implies \bigcup_{i \in I} U_i \in \mathcal{T}$（$I$ 任意，可以不可数）；
3. **有限交封闭**：$U, V \in \mathcal{T} \implies U \cap V \in \mathcal{T}$。

$\mathcal{T}$ 的成员称为**开集**，它们的补集称为**闭集**。

> 续见 [nodes/def.topology.3.md](./def.topology.3.md)
