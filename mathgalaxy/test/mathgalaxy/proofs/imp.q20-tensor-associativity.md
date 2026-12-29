# 用两次平衡万有性质重括号
`imp.q20-tensor-associativity` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.bimodule` 双模 → `prop.tensor-associativity` 双模张量积的结合律

**结合。** 由 $(rn)t=r(nt)$，$(m\otimes n)t=m\otimes(nt)$ 保持 $R$ 的平衡关系，$r(n\otimes p)=(rn)\otimes p$ 保持 $T$ 的平衡关系。这两种作用的模公理在纯张量上由 $N$ 的模公理给出。首因子左 $S$-作用规定为 $s\cdot(m\otimes n)=(sm)\otimes n$；因 $(sm)r=s(mr)$，保持 $R$ 的平衡关系，故良定。它与后续右 $T$-作用交换，因为 $s((m\otimes n)t)=(sm)\otimes(nt)=(s(m\otimes n))t$，从而在左侧三重张量上诱导左 $S$-作用。右侧则由首因子左 $S$-作用与右 $R$-作用相容，同样保持 $R$ 的平衡关系，故左 $S$-作用也良定。固定 $p$，$(m,n)\mapsto m\otimes(n\otimes p)$ 为 $R$-平衡双加性映射，诱导 $u_p:M\otimes_R N\to M\otimes_R(N\otimes_T P)$。在纯张量上有 $u_{p+p'}=u_p+u_{p'}$ 及 $u_p(xt)=u_{tp}(x)$，故对所有 

> 续见 proofs/imp.q20-tensor-associativity.2.md
