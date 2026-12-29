# 良序定理 $\iff$ Zorn引理
`eq.wo-zorn` · 等价 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 → `lem.zorn` Zorn 引理

因 $\mathcal{D}$ 是链，这些良序彼此兼容（任两个中一个是另一个的前段），$\preceq_*$ 是 $W^{*}$ 上的全序，且每个 $W \in \mathcal{D}$ 都是 $(W^{*}, \preceq_*)$ 的前段。它还是良序：任取非空 $S \subseteq W^{*}$，取 $s \in S$ 与含 $s$ 的 $W \in \mathcal{D}$，设 $m$ 是 $S \cap W$ 在 $W$ 中的最小元。对任意 $y \in S$，取含 $y$ 的 $W_{2} \in \mathcal{D}$：若 $y \in W$ 则 $y \in S \cap W$，故 $m \preceq_* y$；否则 $W \subset W_{2}$ 且 $W$ 是 $W_{2}$ 的前段，$y \in W_{2} \setminus W$ 时 $y$ 大于 $W$ 的一切元素，特别 $m \prec_* y$。所以 $m$ 是 $S$ 的最小元。因此 $(W^{*}, \preceq_*)\in \mathcal{W}$ 是 $\mathcal{D}$ 的上界（$\mathcal{D}$ 为空时取 $W^{*}=\emptyset$，空良序属于 $\mathcal{W}$，所以 $\mathcal{W}$ 也非空）。

> 续见 proofs/eq.wo-zorn.5.md
