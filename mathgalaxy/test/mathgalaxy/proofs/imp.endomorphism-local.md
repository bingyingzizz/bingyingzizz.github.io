# 非单位对加法及两侧乘法封闭
`imp.endomorphism-local` · 推出 · strong 边 · 根 `../`

`cor.indecomposable-endomorphism` 不可分解表示的自同态 + `cor.linear-full-rank` 秩与单满射判据 → `lem.endomorphism-local` 自同态环是局部环

由不可分解表示的自同态判据，$E$ 的非单位恰为幂零自同态。记它们的集合为 $J$。

**先看两侧乘法。** 若 $f\in J$ 且 $h\in E$，则 $hf$ 不可逆，否则 $f$ 单射。由有限维单满射判据，$f$ 双射，且逆映射仍与作用交换，矛盾。类似地，若 $fh$ 可逆，则 $f$ 满射，也推出矛盾。

**再看加法。** 若 $f,g\in J$ 而 $s=f+g$ 可逆，令 $u=s^{-1}g$。由上一步，$u\in J$，故存在正整数 $m$ 使 $u^m=0$。于是 $1-u$ 的逆为 $\sum_{j=0}^{m-1}u^j$。但 $1-u=s^{-1}f$ 也在 $J$ 中，矛盾。因此非单位对加法封闭，$E$ 是局部环。

> 续见 proofs/imp.endomorphism-local.2.md
