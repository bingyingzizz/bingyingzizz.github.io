# Zorn引理 $\iff$ Hausdorff 极大原理
`eq.zorn-hausdorff` · 等价 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 → `thm.hausdorff` Hausdorff 极大原理

因 $\mathcal{D}$ 是链，不妨设 $D_{1} \subseteq D_{2}$，于是 $x, y \in D_{2}$，而 $D_{2}$ 是链，故 $x$ 与 $y$ 可比。

所以 $U$ 是链。

又每个 $D \in \mathcal{D}$ 都 $\supseteq C_{0}$，故 $U \supseteq C_{0}$，即 $U \in \mathcal{C}_{0}$，它是 $\mathcal{D}$ 的上界。
2. 由 `lem.zorn`，$\mathcal{C}_{0}$ 有极大元 $M$。$M$ 是包含 $C_{0}$ 的链，且不能再变大，即 $M$ 是包含 $C_{0}$ 的极大链。∎

**Hausdorff 极大原理 ⇒ Zorn引理**

设 $(P, \preceq )$ 是偏序集，且 $P$ 的每条链都有上界，包括空链。

1. 由 `thm.hausdorff`（取 $C_{0} = \emptyset$），$P$ 存在极大链 $M$。
2. $M$ 是链，故由题设有上界 $u \in P$。
3. **断言 $u$ 是极大元**：若不然，存在 $v \in P$ 使 $u \prec v$。

> 续见 proofs/eq.zorn-hausdorff.3.md
