# 利用半单模的补模性质
`imp.semisimple-iff-direct-sum-of-simples` · 推出 · strong 边 · 根 `../`

`prop.semisimple-middle-exact-sequence-splits` 中间项半单的短正合列分裂 + `def.semisimple-module` 半单模 + `def.module-internal-direct-sum` 模的内直和 → `thm.semisimple-iff-direct-sum-of-simples` 半单模等价于单子模的直和

(2)$\implies$(1)：内直和是和，直和因子是单子模。

(1)$\implies$(2)：对短正合列 $0\to0\to M\xrightarrow{1_M}M\to0$ 应用 `prop.semisimple-middle-exact-sequence-splits` 第 (1) 条，取零子模的补模。该补模是 $M$ 自身且由单子模内直和组成。零模取空族。 ∎
