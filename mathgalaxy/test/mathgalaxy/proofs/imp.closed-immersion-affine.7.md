# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

在 $D(c_kc_l)$ 上两式相等。把已证的单射性用于 $B_{c_kc_l}$，知存在公共的 $N$ 使
$$(c_kc_l)^N(a_kc_l-a_lc_k)=0.$$
把 $a_k$ 换成 $a_kc_k^N$，把 $c_k$ 换成 $c_k^{N+1}$，局部分式和基本开集都不变，且 $a_kc_l=a_lc_k$。写 $1=\sum_kr_kc_k$，令 $a=\sum_kr_ka_k$。则


> 续见 proofs/imp.closed-immersion-affine.8.md
