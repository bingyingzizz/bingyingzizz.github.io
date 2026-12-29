# 对内射替代的映射锥逐次移维
`imp.leray-acyclicity` · 推出 · strong 边 · 根 `../`

`def.f-acyclic` F-零调对象 + `def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.left-exact-iff-R0` 左正合性与 R⁰ + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 → `prop.leray-acyclicity` Leray 零调性

**零调的锥。** 令 $C=M(a)$，按 `def.mapping-cone`，$C^n=K^{n+1}\oplus I^n$，故 $C$ 下有界。由 `prop.quasi-iso-cone-acyclic`，$C$ 零调。$C$ 的每一项都是右 $F$-零调对象：$K^{n+1}$ 由假设如此，$I^n$ 是内射对象，以自身为内射消解。两个对象的内射消解逐项直和，给出直和的内射消解，$F$ 又保持有限直和，所以右 $F$-零调对象的有限直和

> 续见 proofs/imp.leray-acyclicity.3.md
