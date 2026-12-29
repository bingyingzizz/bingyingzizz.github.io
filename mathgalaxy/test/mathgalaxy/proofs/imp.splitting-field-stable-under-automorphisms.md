# 自同构置换根集
`imp.splitting-field-stable-under-automorphisms` · 推出 · strong 边 · 根 `../`

`def.splitting-field` 分裂域 + `def.galois-group` Galois 群 → `lem.splitting-field-stable-under-automorphisms` 分裂域在基域上的自同构下不变

在 $E$ 中写 $f=c\prod_i(x-\alpha_i)$。因 $\sigma$ 固定 $f$ 的系数，$f(\sigma(\alpha_i))=\sigma(f(\alpha_i))=0$。把 $\sigma(\alpha_i)$ 代入上述分解，可知它等于某个 $\alpha_j$，故 $\sigma(\alpha_i)\in E$。于是 $\sigma^{-1}(E)$ 包含 $F$ 和所有 $\alpha_i$，由分裂域的生成条件得 $E\subseteq\sigma^{-1}(E)$，即 $\sigma(E)\subseteq E$。对逆自同构重复此论证即得等号。

> 结论：若 $E\subseteq K$ 是非零多项式 $f\in F[x]$ 在 $F$ 上的分裂域，则 $K$ 的每个 $F$-自同构 $\sigma$ 都满足 $\sigma(E)=E$。
