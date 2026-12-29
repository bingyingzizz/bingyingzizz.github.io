# 补模引理（Zorn，和映射单射）与像引理
`imp.semisimple-middle-exact-sequence-splits` · 推出 · strong 边 · 根 `../`

`def.semisimple-module` 半单模 + `def.simple-module` 单模 + `def.module-internal-direct-sum` 模的内直和 + `def.submodule` 子模 + `def.module-hom` 模同态 + `def.exact-sequence` 一般正合列 + `def.split-exact` 分裂短正合列 + `lem.zorn` Zorn 引理 → `prop.semisimple-middle-exact-sequence-splits` 中间项半单的短正合列分裂

模 $S_i$ 的子模，故为 $0$ 或 $S_i$。若为 $0$，则 $i\notin J$，且 $J\cup\{i\}$ 可采：若 $n+\sum_{j\in J}x_j+x_i=0$，则 $x_i\in S_i\cap(N+C)=0$，再由 $J$ 可采得 $n=0$、$x_j=0$。这与极大性矛盾。故每个 $S_i\subseteq N+C$，$M=\sum S_i\subseteq N+C$，加上 $N\cap C=0$，得 $M=N\oplus C$。

> 续见 proofs/imp.semisimple-middle-exact-sequence-splits.4.md
