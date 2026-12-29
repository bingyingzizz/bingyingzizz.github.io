# 写出两步自由消解，再排除第一合冲的投射性
`imp.polynomial-residue-pd` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.projective-module-summand` 投射模的直和项判据 + `def.projective-object` 投射 / 内射对象 + `def.projective-dimension` 投射维数 + `prop.pd-vanishing` 投射维数与消失 → `ex.polynomial-residue-pd` 二元多项式环的剩余域

**排除更短的消解。** 若 $\mathfrak m$ 投射，将 $d$ 的陪域限制为 $\mathfrak m$，由投射对象的提升性质，存在 $R$-线性截面 $s:\mathfrak m\to R^2$。对每个 $z\in R^2$，$z-s(d(z))$ 属于 $\operatorname{im}i$，故有唯一的 $h(z)\in R$ 满足 $i(h(z))=z-s(d(z))$。由 $i$ 的线性与单射性，$h$ 线性，且 $h(i(c))=c$。写 $h(a,b)=ua+vb$，取 $c=1$ 就有 $-yu+xv=1$，在原点取值便得矛盾。

> 续见 proofs/imp.polynomial-residue-pd.5.md
