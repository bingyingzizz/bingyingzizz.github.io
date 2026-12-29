# 写出两步自由消解，再排除第一合冲的投射性
`imp.polynomial-residue-pd` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.projective-module-summand` 投射模的直和项判据 + `def.projective-object` 投射 / 内射对象 + `def.projective-dimension` 投射维数 + `prop.pd-vanishing` 投射维数与消失 → `ex.polynomial-residue-pd` 二元多项式环的剩余域

因此 $\mathfrak m$ 不投射，也不自由。它是上述消解的第一合冲，由 `prop.pd-vanishing`，$\operatorname{pd}_R K>1$。结合上界即得 $\operatorname{pd}_R K=2$。
