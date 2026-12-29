# 选定一对对应的根，延拓后对余因子归纳
`imp.splitting-field-unique` · 推出 · strong 边 · 根 `../`

`lem.isomorphism-extension` 同构延拓 + `thm.poly-ufd` K[x] 是唯一分解整环 + `thm.factor-theorem` 因式定理与根 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 → `thm.splitting-field-unique` 分裂域的唯一性

由因式定理，$f=(x-\alpha)h$，于是 $f^\sigma=(x-\alpha')h^{\sigma_1}$。由生成域的逐步构造，把 $\alpha$ 并入基域后，只需再加入 $h$ 的全部根就得到 $K$。另一边同理。因此两边分别是 $h$ 与 $h^{\sigma_1}$ 在新基域上的分裂域。

> 续见 proofs/imp.splitting-field-unique.4.md
