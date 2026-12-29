# 写出两步自由消解，再排除第一合冲的投射性
`imp.polynomial-residue-pd` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.projective-module-summand` 投射模的直和项判据 + `def.projective-object` 投射 / 内射对象 + `def.projective-dimension` 投射维数 + `prop.pd-vanishing` 投射维数与消失 → `ex.polynomial-residue-pd` 二元多项式环的剩余域

**构造消解。** 令 $i(c)=(-yc,xc)$，$d(a,b)=xa+yb$，考虑
$$0\longrightarrow R\xrightarrow{i} R^2\xrightarrow{d}R\xrightarrow{q}K\longrightarrow0.$$
显然 $d i=0$，$d$ 的像是 $\ker q=\mathfrak m$，且 $i$ 单射，因为 $xc=0$ 蕴含 $c=0$。若 $xa+yb=0$，令 $x=0$ 得 $yb(0,y)=0$，所以 $b(0,y)=0$。按 $x$ 的幂展开可写 $b=xc$。代回并消去 $x$ 得 $a=-yc$，故 $\ker d=\operatorname{im}i$。这就是一条自由消解。由 `prop.projective-module-summand`，自由模都投射，故按投射维数的定义，

> 续见 proofs/imp.polynomial-residue-pd.3.md
