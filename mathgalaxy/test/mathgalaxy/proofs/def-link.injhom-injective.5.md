# 用内射性证明下有界、逐项内射的零调上链复形可缩
`def-link.injhom-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `def.homotopy` 同伦 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `prop.split-exact-biproduct` 分裂引理 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-complex-homotopy` 内射复形：零调、拟同构与同伦

$D_J(fg)=fD_I(g)=f=D_J(1_J)$，故 $fg=1_J$。反向由`prop.cohomology-on-homotopy`，同伦逆诱导互逆上同调映射。

> 证明的关键是内射对象的「分裂短正合列」判据（`prop.injective-criterion`）。
