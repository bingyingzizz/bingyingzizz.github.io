# 选定一对对应的根，延拓后对余因子归纳
`imp.splitting-field-unique` · 推出 · strong 边 · 根 `../`

`lem.isomorphism-extension` 同构延拓 + `thm.poly-ufd` K[x] 是唯一分解整环 + `thm.factor-theorem` 因式定理与根 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 → `thm.splitting-field-unique` 分裂域的唯一性

设 $n>0$。由多项式唯一分解，取 $f$ 的一个不可约因子 $p$。在 $K[x]$ 中，$f$ 的不可约因子全是一次的，故非常数因子 $p$ 也分裂。类似地 $p^\sigma$ 在 $K'$ 中分裂。各选一根 $\alpha,\alpha'$。由单扩张同构延拓引理，$\sigma$ 延拓为 $\sigma_1:F(\alpha)\to F'(\alpha')$，将 $\alpha$ 送到 $\alpha'$。

> 续见 proofs/imp.splitting-field-unique.3.md
