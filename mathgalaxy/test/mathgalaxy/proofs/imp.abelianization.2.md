# 构造到交换群的态射集的自然双射
`imp.abelianization` · 推出 · strong 边 · 根 `../`

`prop.commutator-quotient-criterion` 交换商与换位子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 + `def.adjoint` 伴随函子 → `prop.abelianization` 交换化

若 $A$ 是交换群，由群同态保乘法与逆元，$f:G\to A$ 为群同态时满足 $f([x,y])=[f(x),f(y)]=e$，由生成子群的有限积刻画，$f$ 消去交换子及其逆元的一切有限乘积，因而 $[G,G]\subseteq\ker f$。由商群的泛性质，存在唯一的同态 $\bar f:G^{\mathrm{ab}}\to A$ 满足 $\bar f\pi_G=f$。反过来，与 $\pi_G$ 复合就还原 $f$，故有双射
$$\operatorname{Hom}_{\mathbf{Grp}}(G,A)\cong\operatorname{Hom}_{\mathbf{Ab}}(G^{\mathrm{ab}},A).$$

> 续见 proofs/imp.abelianization.3.md
