# 对核对取商，再由核对比较两个分解
`imp.pretopos-factorization` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.effective-equivalence` 有效等价关系 + `def.image` 像 / 余像 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.pretopos-factorization` 满-单分解

设 $f : X \to Y$。取核对 $R := X \times_{Y} X$，它是 $X$ 上的等价关系。由预拓扑斯第 3 条，等价关系**有效**，所以可以取商

$$\overline{X} := X/R = \operatorname{coeq}(R \rightrightarrows X),\qquad \pi : X\twoheadrightarrow\overline{X}$$

两条投影在 $f$ 下相等，故 $f$ 穿过商，得到分解

$$f : X \twoheadrightarrow \overline{X} \xrightarrow{\ l\ } Y,\qquad f=l\circ\pi .$$

> 续见 proofs/imp.pretopos-factorization.2.md
