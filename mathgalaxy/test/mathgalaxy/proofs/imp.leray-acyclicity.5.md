# 对内射替代的映射锥逐次移维
`imp.leray-acyclicity` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-iff-R0` 左正合性与 R⁰ + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 → `prop.leray-acyclicity` Leray 零调性

`prop.right-derived-zero-left-exact` 为零，零次的比较由 `prop.left-exact-iff-R0` 为同构，所以 $Z^{n+1}$ 也是右 $F$-零调对象。于是每个 $Z^n$ 都满足 $R^1F(Z^n)=0$，同一长正合列在零次附近给出短正合列
$$0\to F(Z^n)\to F(C^n)\to F(Z^{n+1})\to0.$$

> 续见 proofs/imp.leray-acyclicity.6.md
