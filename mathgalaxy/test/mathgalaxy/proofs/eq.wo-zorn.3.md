# 良序定理 $\iff$ Zorn引理
`eq.wo-zorn` · 等价 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 → `lem.zorn` Zorn 引理

$(W_{1}, \preceq _{1}) \le (W_{2}, \preceq _{2}) \iff W_{1} \subseteq W_{2}$，$\preceq _{1} = \preceq _{2}|W_{1}$，且 $W_{1}$ 是 $(W_{2}, \preceq _{2})$ 的一个前段。

1. $(\mathcal{W}, \le )$ 是偏序集。每个良序都是自身的前段，互为前段的两个良序底集和序关系都相同。前段的前段仍是前段，因为比其中某元素小的元素先属于外层前段，再属于内层前段。下文用底集代称链中的良序。
2. **每个链有上界**：设 $\mathcal{D} \subseteq \mathcal{W}$ 是链。令 $W^{*} = \bigcup \{ W : (W, \preceq ) \in \mathcal{D} \}$，在 $W^{*}$ 上定义

$$x\preceq_* y\iff\exists (W,\preceq_W)\in\mathcal D\; (x\in W\land y\in W\land x\preceq_W y)$$

> 续见 proofs/eq.wo-zorn.4.md
