# 用中国剩余定理拆开不变因子，再把素元幂拼回整除链
`imp.pid-elementary-divisor-form` · 推出 · strong 边 · 根 `../`

`thm.pid-fg-module-structure` PID 上有限生成模的结构 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.comaximal-product-equals-intersection` 两两互素理想的积等于交 + `thm.crt-rings` 中国剩余定理（环论形式） → `cor.pid-elementary-divisor-form` PID 上有限生成模的初等因子形式

由有限生成模结构定理的唯一性部分，$r$ 和各理想 $(b_t)$ 都由这个模确定。每个 $b_t$ 的素元分解在相伴意义下唯一，其中出现的素元幂合起来恰为原来的全部 $q_j$，重数也相同。所以各理想 $(q_j)$ 连同重数由这个模确定。
