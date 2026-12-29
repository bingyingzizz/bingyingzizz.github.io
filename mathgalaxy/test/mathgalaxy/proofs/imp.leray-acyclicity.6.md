# 对内射替代的映射锥逐次移维
`imp.leray-acyclicity` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-iff-R0` 左正合性与 R⁰ + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 → `prop.leray-acyclicity` Leray 零调性

**施加函子。** $F(C)$ 的微分 $F(C^n)\to F(C^{n+1})$ 分解为满态射 $F(C^n)\to F(Z^{n+1})$ 与单态射 $F(Z^{n+1})\to F(C^{n+1})$ 的复合。因此它在第 $n$ 次的核与前一微分的像都是 $F(Z^n)$，$F(C)$ 零调。由 `prop.additive-iff-preserves-biproduct`，$F$ 保持双积的含入与投影，分块微分逐项作用后得到 $F(C)=M(F(a))$。再由 `prop.quasi-iso-cone-acyclic`，$F(a)$ 是

> 续见 proofs/imp.leray-acyclicity.7.md
