# 对内射替代的映射锥逐次移维
`imp.leray-acyclicity` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-iff-R0` 左正合性与 R⁰ + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 → `prop.leray-acyclicity` Leray 零调性

**对闭链归纳。** 记 $Z^n=\ker(C^n\to C^{n+1})$。由 $C$ 零调和 `prop.cycle-boundary-sequences`，有短正合列
$$0\to Z^n\to C^n\to Z^{n+1}\to0.$$
$n$ 充分小时 $Z^n=0$。设 $Z^n$ 是右 $F$-零调对象。由 `thm.derived-long-exact`，对 $q\ge1$ 有正合段
$$R^qF(C^n)\to R^qF(Z^{n+1})\to R^{q+1}F(Z^n).$$
按 `def.f-acyclic`，两端都是零，故 $R^qF(Z^{n+1})=0$。负次的导出由 

> 续见 proofs/imp.leray-acyclicity.5.md
