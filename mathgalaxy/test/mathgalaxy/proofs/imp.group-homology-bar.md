# 将左标准消解改作右消解并在一次链上读出交换化
`imp.group-homology-bar` · 推出 · strong 边 · 根 `../`

`def.group-homology` 群同调 + `prop.group-ring-inversion` 群环取逆与反环 + `prop.bar-resolution-exact` 标准消解的正合性 + `prop.tor-balanced` 挠积的双边算法 + `def.bar-resolution` 标准消解 + `prop.coinvariants-tensor` 余不变量的张量表达 + `prop.abelianization` 交换化 → `prop.group-homology-bar` 标准消解计算群同调

由 `prop.group-ring-inversion`，取逆是群环与反环的同构。按模范畴的约定，右模就是反环上的左模。沿此同构把左模换成右模，不改底层 $R$-模、同态和正合性；左自由基同样是右自由基，因为取逆双射群环且反转乘法。由 `prop.bar-resolution-exact` 得右自由消解 $B_\bullet^{\mathrm r}\to R$。用 `prop.tor-balanced` 及 $H_n(G,M)=\operatorname{Tor}_n^{R[G]}(R,M)$ 即得第一个计算式。

> 续见 proofs/imp.group-homology-bar.2.md
