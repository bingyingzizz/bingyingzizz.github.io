# 补模引理（Zorn，和映射单射）与像引理
`imp.semisimple-middle-exact-sequence-splits` · 推出 · strong 边 · 根 `../`

`def.semisimple-module` 半单模 + `def.simple-module` 单模 + `def.module-internal-direct-sum` 模的内直和 + `def.submodule` 子模 + `def.module-hom` 模同态 + `def.exact-sequence` 一般正合列 + `def.split-exact` 分裂短正合列 + `lem.zorn` Zorn 引理 → `prop.semisimple-middle-exact-sequence-splits` 中间项半单的短正合列分裂

**引理 B（像）。** 若 $\pi:M\to Q$ 是满同态且 $M=\sum S_i$ 半单，则 $Q$ 半单：$\ker(\pi|_{S_i})$ 是单模 $S_i$ 的子模，故 $\pi(S_i)=0$ 或  $\pi|_{S_i}$ 到其像是同构、$\pi(S_i)$ 为单模；$Q=\sum_i\pi(S_i)$ 是其中非零者之和。

> 续见 proofs/imp.semisimple-middle-exact-sequence-splits.5.md
