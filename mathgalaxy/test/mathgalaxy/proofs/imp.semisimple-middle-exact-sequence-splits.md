# 补模引理（Zorn，和映射单射）与像引理
`imp.semisimple-middle-exact-sequence-splits` · 推出 · strong 边 · 根 `../`

`def.semisimple-module` 半单模 + `def.simple-module` 单模 + `def.module-internal-direct-sum` 模的内直和 + `def.submodule` 子模 + `def.module-hom` 模同态 + `def.exact-sequence` 一般正合列 + `def.split-exact` 分裂短正合列 + `lem.zorn` Zorn 引理 → `prop.semisimple-middle-exact-sequence-splits` 中间项半单的短正合列分裂

**引理 A（补）。** 设 $M=\sum_{i\in I}S_i$，$S_i$ 为单子模，$N\le M$ 为子模。则存在 $C\le M$ 使 $M=N\oplus C$（内直和）。

证明。对 $J\subseteq I$ 记 $\tau_J:N\oplus\bigoplus_{j\in J}S_j\to M$，$(n,(x_j))\mapsto n+\sum_jx_j$（外直和到 $M$ 的和映射；$N$ 是一个**单独的分量**，即使 $N$ 恰好等于某个 $S_j$ 也不与之混同）。称 $J$ **可采**，若 $\tau_J$ 单射；令 $\mathcal J$ 为全体可采 $J$，按包含排序。

> 续见 proofs/imp.semisimple-middle-exact-sequence-splits.2.md
