# 写出两步自由消解，再排除第一合冲的投射性
`imp.polynomial-residue-pd` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.projective-module-summand` 投射模的直和项判据 + `def.projective-object` 投射 / 内射对象 + `def.projective-dimension` 投射维数 + `prop.pd-vanishing` 投射维数与消失 → `ex.polynomial-residue-pd` 二元多项式环的剩余域

域上的多项式环 $k[y]$ 是整环，整环上的多项式环 $R=k[y][x]$ 仍是整环。记 $q:R\to K$ 为商映射。每个多项式减去常数项后都属于 $\mathfrak m$，而该理想中的元素在原点都取零，故取常数项给出 $K\cong k$。

> 续见 proofs/imp.polynomial-residue-pd.2.md
