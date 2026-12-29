# 将左标准消解改作右消解并在一次链上读出交换化
`imp.group-homology-bar` · 推出 · strong 边 · 根 `../`

`def.group-homology` 群同调 + `prop.group-ring-inversion` 群环取逆与反环 + `prop.bar-resolution-exact` 标准消解的正合性 + `prop.tor-balanced` 挠积的双边算法 + `def.bar-resolution` 标准消解 + `prop.coinvariants-tensor` 余不变量的张量表达 + `prop.abelianization` 交换化 → `prop.group-homology-bar` 标准消解计算群同调

取 $R=\mathbb Z$。在余不变量链复形 $C_\bullet=\mathbb Z\otimes_{\mathbb Z[G]}B_\bullet$ 中，$C_n$ 自由生成于 $[g_1|\ldots|g_n]$。由标准微分得 $d_1=0$，$d_2[g|h]=[h]-[gh]+[g]$。于是 $H_1(C)=C_1/\operatorname{im}d_2$，由 $[g]$ 生成且有全部关系 $[gh]=[g]+[h]$。从 $G$ 到该商的映射 $g\mapsto[g]$ 是群同态，故经交换化唯一分解；反向以 $[g]\mapsto[g]_{\mathrm{ab}}$ 线性延拓，关系成立。两者互逆，得到所述同构。
