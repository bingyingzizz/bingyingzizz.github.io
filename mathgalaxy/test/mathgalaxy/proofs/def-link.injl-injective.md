# 先延拓增广映射，再用负次分裂证明同伦唯一性
`def-link.injl-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `prop.cohomology-on-homotopy` 上同调的加法性 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-resolution-lift` 内射消解之间的提升

由 `prop.quasi-iso-precompose-injective`，沿 $\varepsilon_M$ 预合成给出从 $I$ 到 $J$ 的同伦类与从 $M[0]$ 到 $J$ 的同伦类之间的双射。取对应于 $\varepsilon_N f$ 的同伦类，任取代表 $F$。由 `prop.cohomology-on-homotopy`，它满足要求的零次等式。

> 续见 proofs/def-link.injl-injective.2.md
