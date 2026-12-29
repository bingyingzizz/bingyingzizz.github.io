# 良序定理 $\iff$ Zorn引理
`eq.wo-zorn` · 等价 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 → `lem.zorn` Zorn 引理

**$C$ 是 $\preceq$链**：设 $q, p \in C$。相等时由自反性可比，否则不妨 $q < p$。则 $q \in C_{p}$，而 $p$ 被放进 $C$，所以 $q \preceq p$。

**取上界**：由题设，$C$ 有 $\preceq$上界 $u \in P$。

**$u$ 是极大元**：设 $w \in P$ 且 $u \preceq w$。则对一切 $c \in C$ 有 $c \preceq u \preceq w$，于是 $C_{w} \subseteq C$ 中每个元素都 $\preceq w$，$w$ 被放进 $C$。$u$ 是 $C$ 的上界，故 $w \preceq u$，由反对称 $w = u$。所以 $u$ 没有严格更大的元素。

故 $u$ 是 $P$ 的 $\preceq$极大元。∎

**Zorn引理 ⇒ 良序定理**

设 $X$ 是集合。记 $\mathcal W$ 为所有二元组 $(W,\preceq_W)$ 组成的集合，其中 $W\subseteq X$，$\preceq_W$ 是 $W$ 上的良序。所有这样的二元组由 $\mathcal P(X)\times\mathcal P(X\times X)$ 经 `ax.sep` 分离得到。

按**初始段延拓**排序：

> 续见 proofs/eq.wo-zorn.3.md
