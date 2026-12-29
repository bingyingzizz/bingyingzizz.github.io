# 先延拓增广映射，再用负次分裂证明同伦唯一性
`def-link.injl-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `prop.cohomology-on-homotopy` 上同调的加法性 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-resolution-lift` 内射消解之间的提升

特别地 $J^{-1}\to B^0(J)$ 有截面。将 $k^0$ 经 $B^0(J)$ 的分解与截面复合，得到 $a:M\to J^{-1}$ 使 $d_Ja=k^0$。其余次数取零即给出 $k$ 的零伦。因此所有满足条件的 $F$ 预合成后同伦，双射的单射性给出所求唯一性。
