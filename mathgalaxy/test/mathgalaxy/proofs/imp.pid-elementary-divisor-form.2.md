# 用中国剩余定理拆开不变因子，再把素元幂拼回整除链
`imp.pid-elementary-divisor-form` · 推出 · strong 边 · 根 `../`

`thm.pid-fg-module-structure` PID 上有限生成模的结构 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.comaximal-product-equals-intersection` 两两互素理想的积等于交 + `thm.crt-rings` 中国剩余定理（环论形式） → `cor.pid-elementary-divisor-form` PID 上有限生成模的初等因子形式

若只有一个素元幂，则商模已是所需形式。否则由两两互素理想的积等于交，所有素元幂理想的交就是 $(d)$。由中国剩余定理，$R/(d)$ 同构于对应循环商的有限直积。该同构保持标量乘法，有限直积又与有限直和一致，故得到所述模分解。

> 续见 proofs/imp.pid-elementary-divisor-form.3.md
