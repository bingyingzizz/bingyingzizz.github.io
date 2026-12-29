# 总微分的平方为零
`imp.total-complex-differential` · 推出 · strong 边 · 根 `../`

`def.total-complex` 总复形 + `def.bicomplex` 双复形 + `def.product` 积 / 余积 → `prop.total-complex-differential` 总微分的平方为零

由余积的万有性质，只需逐个与分量含入复合。对 $K^{p,q}$，先作用 $d$ 后第一指标变为 $p+1$，先作用 $d'$ 则第一指标仍为 $p$。省略到相应直和分量的含入，得到
$$D^2|_{K^{p,q}}=d^2+(-1)^{p+1}d'd+(-1)^pdd'+(-1)^{2p}(d')^2.$$
首尾两项各为零，中间两项由 $d'd=dd'$ 抵消。
