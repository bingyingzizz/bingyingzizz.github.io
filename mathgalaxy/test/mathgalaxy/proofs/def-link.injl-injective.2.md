# 先延拓增广映射，再用负次分裂证明同伦唯一性
`def-link.injl-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `prop.cohomology-on-homotopy` 上同调的加法性 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-resolution-lift` 内射消解之间的提升

反过来，任取满足零次等式的 $F$，令 $k=F\varepsilon_M-\varepsilon_N f$。则 $k^0$ 经 $B^0(J)$ 分解。由于 $J$ 与 $N[0]$ 拟同构，对 $n<0$ 有短正合列 $0\to B^n(J)\to J^n\to B^{n+1}(J)\to0$。从下界以前的零对象开始归纳。若 $B^n(J)$ 内射，由 `prop.injective-criterion` 得该列分裂，故 $B^{n+1}(J)$ 是内射对象的直和项，也内射（先延拓到原对象再作投影）。

> 续见 proofs/def-link.injl-injective.3.md
