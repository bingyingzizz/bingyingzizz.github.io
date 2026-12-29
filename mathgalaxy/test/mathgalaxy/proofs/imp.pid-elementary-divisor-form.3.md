# 用中国剩余定理拆开不变因子，再把素元幂拼回整除链
`imp.pid-elementary-divisor-form` · 推出 · strong 边 · 根 `../`

`thm.pid-fg-module-structure` PID 上有限生成模的结构 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.comaximal-product-equals-intersection` 两两互素理想的积等于交 + `thm.crt-rings` 中国剩余定理（环论形式） → `cor.pid-elementary-divisor-form` PID 上有限生成模的初等因子形式

**唯一性。** 任取一个这样的分解。把各 $q_j$ 按所含素元的相伴类分组，每组按指数从大到小排列，后面用指数零补齐。对 $t\ge1$，令 $b_t$ 为各组第 $t$ 个素元幂之积。只有有限多个 $b_t$ 不是单位，而且 $b_{t+1}\mid b_t$。对每个非单位的 $b_t$ 应用上述拆分，$R/(b_t)$ 同构于相应各 $R/(q_j)$ 的直和。因此给定的模同构于 $R^r$ 与这些 $R/(b_t)$ 的直和。把非单位的 $b_t$ 倒序排列，就得到不变因子的整除链。

> 续见 proofs/imp.pid-elementary-divisor-form.4.md
