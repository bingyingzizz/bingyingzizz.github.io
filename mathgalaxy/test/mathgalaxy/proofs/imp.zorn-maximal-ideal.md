# Zorn 引理：每个真理想都含在极大理想里
`imp.zorn-maximal-ideal` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.ideal` 理想 + `def.maximal-ideal` 极大理想 + `def.ring` 环 → `thm.maximal-ideal-existence` 极大理想存在定理

设 $A \ne 0$ 是含幺交换环，$I \subset A$ 是真理想。考虑

$$\mathcal{S} := \{\, J \trianglelefteq A : I \subseteq J,\ J \ne A \,\},$$

按**包含**排序。$\mathcal{S}$ 非空（$I \in \mathcal{S}$）。

**链有上界**：空链以 $I$ 为上界。对非空链 $\{J_{\alpha}\}$，令 $J := \bigcup_{\alpha} J_{\alpha}$。

并集含有所给理想。任意两个元素必落在同一个 $J_{\alpha}$ 里，因为链是全序，故它们的差仍在并中。任一元素与任意环元的乘积也仍在容纳它的理想中，所以并集是理想。

> 续见 proofs/imp.zorn-maximal-ideal.2.md
