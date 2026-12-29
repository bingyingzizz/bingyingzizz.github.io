# Zorn 引理：每个真理想都含在极大理想里
`imp.zorn-maximal-ideal` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.ideal` 理想 + `def.maximal-ideal` 极大理想 + `def.ring` 环 → `thm.maximal-ideal-existence` 极大理想存在定理

若某个 $J_{\alpha}$ 含 $1$，则对每个 $a\in A$ 都有 $a=a1\in J_{\alpha}$，与它是真理想矛盾。故 $1\notin J$，并集也是真理想。

所以 $J \in \mathcal{S}$。

由 Zorn 引理，$\mathcal{S}$ 有极大元 $M$。$M$ 就是含 $I$ 的极大理想：若 $M \subset J' \ne A$ 也是理想，则 $J' \in \mathcal{S}$ 且严格大于 $M$，矛盾。

最后，非零环的零理想是真理想。对它应用以上结论，就知每个非零含幺交换环都有极大理想。

> 含幺交换环的每个真理想 $I$ 都包含在某个极大理想 $M$ 中。特别地，取 $I=(0)$ 就得到极大理想的存在性。
