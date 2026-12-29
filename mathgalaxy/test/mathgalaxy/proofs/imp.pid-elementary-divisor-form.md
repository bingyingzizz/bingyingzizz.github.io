# 用中国剩余定理拆开不变因子，再把素元幂拼回整除链
`imp.pid-elementary-divisor-form` · 推出 · strong 边 · 根 `../`

`thm.pid-fg-module-structure` PID 上有限生成模的结构 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.comaximal-product-equals-intersection` 两两互素理想的积等于交 + `thm.crt-rings` 中国剩余定理（环论形式） → `cor.pid-elementary-divisor-form` PID 上有限生成模的初等因子形式

**存在性。** 由有限生成模结构定理，保留自由部分，只须分解每个 $R/(d)$。由主理想整环的唯一分解性，$d$ 在相差单位的意义下是若干互不相伴素元的正次幂之积。不同素元的幂生成的两个理想之和是主理想，其生成元同时整除这两个素元幂，故只能是单位。这些理想因而两两互素。

> 续见 proofs/imp.pid-elementary-divisor-form.2.md
