# 平移一个最短关系并消去一项
`imp.dedekind-independence` · 推出 · strong 边 · 根 `../`

`def.group-hom` 群同态 + `def.linear-independence` 线性无关 → `lem.dedekind-independence` Dedekind 特征标线性无关定理

反设有非平凡关系，选非零系数个数最少的一个，去掉零项后记作 $\sum_{i=1}^s c_i\chi_i(y)=0$，对每个 $y\in G$ 成立。取单位元知 $\sum_i c_i=0$，所以 $s\ge2$。

因 $\chi_1\ne\chi_s$，取 $x$ 使 $\chi_1(x)\ne\chi_s(x)$。把关系中的 $y$ 换成 $xy$，再减去 $\chi_s(x)$ 倍的原关系。由群同态的乘法性，
$$\sum_{i=1}^{s-1}c_i\bigl(\chi_i(x)-\chi_s(x)\bigr)\chi_i(y)=0.$$
首项系数非零，末项已经消去。这给出更短的非平凡关系，矛盾。

> 结论：两两不同的群同态 $\chi_1,\ldots,\chi_r:G\to F^\times$ 若满足 $\sum_ic_i\chi_i=0$，则所有 $c_i=0$。
