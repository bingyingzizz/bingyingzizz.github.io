# 把诱导同态限制到增广的核
`imp.reduced-homology-properties` · 推出 · strong 边 · 根 `../`

`def.reduced-homology` 约化同调 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.point-homology` 一点的奇异同调 → `prop.reduced-homology-properties` 约化同调的函子性

**函子性。** 增广在边界上为零，故诱导 $\bar\varepsilon_X:H_0(X)\to\mathbb Z$。按 `def.reduced-homology`，$\widetilde H_0(X)=\ker\bar\varepsilon_X$。连续映射把点送到点，因而 $f_\#$ 不改变零次链的系数之和，$\bar\varepsilon_Yf_*=\bar\varepsilon_X$。于是普通同调的 $f_*$ 把 $\ker\bar\varepsilon_X$ 送入 $\ker\bar\varepsilon_Y$。正次的约化同调就是普通同调。由 `prop.singular-chain-functor`，普通同调保持恒等与复合，限制后仍然如此。

> 续见 proofs/imp.reduced-homology-properties.2.md
