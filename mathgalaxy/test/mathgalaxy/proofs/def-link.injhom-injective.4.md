# 用内射性证明下有界、逐项内射的零调上链复形可缩
`def-link.injhom-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `def.homotopy` 同伦 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `prop.split-exact-biproduct` 分裂引理 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-complex-homotopy` 内射复形：零调、拟同构与同伦

对每个下有界逐项内射目标 $T$，沿拟同构预合成由 `prop.quasi-iso-precompose-injective` 给出同伦类双射。若 $I$ 与 $J$ 由拟同构之字形相连，沿途按方向复合这些双射或其逆，得关于 $T$ 自然的双射 $D_T:[J,T]\to[I,T]$，其中方括号表示同伦类。取 $f=D_J(1_J)$、$g=D_I^{-1}(1_I)$。自然性给出 $gf=D_I(g)=1_I$，而 

> 续见 proofs/def-link.injhom-injective.5.md
