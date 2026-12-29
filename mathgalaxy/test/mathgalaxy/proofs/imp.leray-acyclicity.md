# 对内射替代的映射锥逐次移维
`imp.leray-acyclicity` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-iff-R0` 左正合性与 R⁰ + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 → `prop.leray-acyclicity` Leray 零调性

**比较的代表。** 由 `thm.k-plus-injectives` 取下有界逐项内射复形 $I$ 与拟同构 $a:K\to I$。按 `def.right-derived-functor`，自然比较 $F(K)\to RF(K)$ 由 $F(a):F(K)\to F(I)$ 代表，所以只需证明 $F(a)$ 是拟同构。

> 续见 proofs/imp.leray-acyclicity.2.md
