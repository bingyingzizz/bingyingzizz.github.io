# 检验理想延拓，再将同伦等式模去极大理想
`imp.unbounded-injective-acyclic` · 推出 · strong 边 · 根 `../`

`thm.baer-criterion` 内射的理想判据 + `def.acyclic-complex` 零调复形 + `def.homotopy` 同伦 + `def.quasi-iso` 拟同构 → `ex.unbounded-injective-acyclic` 无界内射反例

乘 $\varepsilon$ 的核和像都是 $\varepsilon R$，故微分平方为零且复形零调。常数项非零的元素 $a+b\varepsilon$ 可逆，逆为 $a^{-1}-ba^{-2}\varepsilon$。因而真理想都在一维 $k$ 空间 $\varepsilon R$ 中，只有零理想和 $\varepsilon R$。给定 $R$-线性映射 $f:\varepsilon R\to R$，有 $\varepsilon f(\varepsilon)=0$，故 $f(\varepsilon)=c\varepsilon$，乘 $c$ 就是到全环的延拓。零理想和全环的延拓显然，由`thm.baer-criterion`得 $R$ 内射。

对任意同伦 $h$，$dh+hd$ 的像都包含在 $\varepsilon R$ 中，故不可能等于恒等。零复形与 $I$ 各次上同调都为零，故零映射是拟同构，但任意经零复形的复合都是零，不能同伦于 $1_I$。
