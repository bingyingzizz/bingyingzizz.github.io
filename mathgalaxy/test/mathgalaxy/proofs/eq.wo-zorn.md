# 良序定理 $\iff$ Zorn引理
`eq.wo-zorn` · 等价 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 → `lem.zorn` Zorn 引理

**良序定理 ⇒ Zorn引理**

设 $(P, \preceq )$ 是偏序集，且 $P$ 的每条链都有上界，包括空链。由 `thm.wellordering`，取 $P$ 上的一个良序 $\le$（与 $\preceq$ 无关）。

沿 $\le$ 逐点决定子集 $C \subseteq P$：对 $p \in P$，令 $C_{p} = \{ q \in C : q < p \}$（已决定的部分），当且仅当 $p$ 是 $C_{p}$ 的 $\preceq$上界（即 $q \preceq p$ 对一切 $q \in C_{p}$）时把 $p$ 放进 $C$。这是对良序集 $(P, \le )$ 的递归，见 `thm.recursion-wellorder`。具体地，递归决定的是函数 $\chi:P\to\{0,1\}$。若 $p$ 是 $\{q<p:\chi(q)=1\}$ 的 $\preceq$上界，则 $\chi(p)=1$，否则 $\chi(p)=0$。这条规则只依赖 $\chi$ 在 $p$ 之前的取值，故 $\chi$ 存在且唯一，再令 $C=\{p\in P:\chi(p)=1\}$。

> 续见 proofs/eq.wo-zorn.2.md
