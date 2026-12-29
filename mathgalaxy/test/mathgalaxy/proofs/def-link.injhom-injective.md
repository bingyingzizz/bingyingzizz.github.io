# 用内射性证明下有界、逐项内射的零调上链复形可缩
`def-link.injhom-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `def.homotopy` 同伦 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `prop.split-exact-biproduct` 分裂引理 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-complex-homotopy` 内射复形：零调、拟同构与同伦

设 $I^\bullet$ 下有界、逐项内射并且无环，记 $Z^n=\ker d^n$，由`def.acyclic-complex`，有短正合列 $0\to Z^n\xrightarrow{j_n} I^n\xrightarrow{p_n} Z^{n+1}\to0$。在下界以前 $Z^n=0$；从最低次数开始归纳：若 $Z^n$ 内射，由`prop.injective-criterion`， $j_n$ 有收缩，短正合列分裂，$Z^{n+1}$ 为 $I^n$ 的直和项，因而内射。注意并非由中项内射

> 续见 proofs/def-link.injhom-injective.2.md
