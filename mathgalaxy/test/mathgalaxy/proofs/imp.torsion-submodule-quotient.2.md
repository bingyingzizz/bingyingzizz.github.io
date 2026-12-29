# 将消去各元素的非零标量相乘
`imp.torsion-submodule-quotient` · 推出 · strong 边 · 根 `../`

`def.torsion-submodule` 挠子模 + `def.torsion-free-module` 无挠模 + `def.int-domain` 整环 + `def.submodule` 子模 + `def.module-hom` 模同态 + `prop.quotient-module-universal` 商模的泛性质 → `prop.torsion-submodule-quotient` 模去挠子模

**商模。** 设 $r\ne0$ 且 $r(m+T)=0$，则 $rm\in T$，故有非零的 $s\in R$ 使 $srm=0$。由 $sr\ne0$ 得 $m\in T$，即 $m+T=0$。所以 $M/T$ 无挠。

**模同态。** 若 $m\in T$，取非零的 $r$ 使 $rm=0$，则 $rf(m)=f(rm)=0$，故 $f(m)\in N_{\mathrm{tors}}$。若 $N$ 无挠，则 $f(T)=0$，即 $T\subseteq\ker f$。由 `prop.quotient-module-universal`，$f$ 唯一地经自然投影 $M\to M/T$ 分解。

> 所证结论：设 $R$ 是交换整环，$M$ 是 $R$-模。挠元组成子模 $T=M_{\mathrm{tors}}$，商模 $M/T$ 无挠。任意模同态 $f:M\to N$ 都满足 $f(T)\subseteq N_{\mathrm{tors}}$。若 $N$ 无挠，则 $f$ 唯一地经自然投影 $M\to M/T$ 分解。
