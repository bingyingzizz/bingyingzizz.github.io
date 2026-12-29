# 对核对取商，再由核对比较两个分解
`imp.pretopos-factorization` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.effective-equivalence` 有效等价关系 + `def.image` 像 / 余像 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.pretopos-factorization` 满-单分解

**唯一性。** 若 $f = X \xrightarrow{\ \pi'\ } X' \xrightarrow{\ l'\ } Y$ 是另一个满-单分解，则由 $l'$ 是单态射得 $X \times_{X'} X = X\times_{Y}X=R$（核对不变）。$\pi'$ 满，由第 4 条它是**正则**的，再由 `prop.regular-epi-kernel-pair` 得 $\pi' = \operatorname{coeq}(X \times_{X'} X \rightrightarrows X)=\operatorname{coeq}(R\rightrightarrows X)$，所以 $\pi'$ 与 $\pi$ 是同一对箭头的余等化子。由泛性质存在唯一同构 $X' \cong \overline{X}$，与 $\pi,\pi'$ 及到 $Y$ 的映射相容。

> 续见 proofs/imp.pretopos-factorization.4.md
