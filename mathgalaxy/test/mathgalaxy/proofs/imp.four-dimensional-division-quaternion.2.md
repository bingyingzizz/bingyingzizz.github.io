# 借二次子域从反交换生成元构造一组基
`imp.four-dimensional-division-quaternion` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 + `def.division-algebra` 除法代数 + `cor.linear-full-rank` 秩与单满射判据 + `thm.dimension` 维数良定义 + `prop.basis-unique-expansion` 基的唯一表示判据 + `def.field-extension` 域扩张 + `prop.quaternion-model` 四元数代数的构造与唯一性 + `def.ring-center` 环的中心 → `thm.four-dimensional-division-quaternion` 四维中心除代数是四元数代数

的唯一表示判据， $c_l e_k$ 构成 $D$ 的一组 $F$-基。由维数良定义，$4=md$，$[F(x):F]=d$ 整除 $4$；它不为 $1$，也不为 $4$（否则 $D=F(x)$ 交换，与中心为 $F$ 矛盾）。故为 $2$。此时 $1,x$ 是 $F(x)$ 的一组 $F$-基，故可写 $x^2+ux+v=0$，其中 $u,v\in F$。取 $i=x+u/2\in F(x)$，则 $i^2=a=u^2/4-v$。若它是平方，则平方差分解和无零因子性迫使 $i\in F$，矛盾。故 $a$ 非平方，且 $F(\sqrt a)\to F(i)$，$r+s\sqrt a\mapsto r+si$ 是域同构，

> 续见 proofs/imp.four-dimensional-division-quaternion.3.md
