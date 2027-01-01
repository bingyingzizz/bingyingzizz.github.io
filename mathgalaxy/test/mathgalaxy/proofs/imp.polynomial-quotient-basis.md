# 用唯一余式确定每个陪集的坐标
`imp.polynomial-quotient-basis` · 推出 · strong 边 · 根 `../`

`thm.division-algorithm` 带余除法 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `prop.unit-leading-polynomial-quotient-basis` 单位首项多项式商环的自由基 → `prop.polynomial-quotient-basis` 多项式商环的余式基

因为域上非零多项式的首项系数都是单位，所以本结论是 `prop.unit-leading-polynomial-quotient-basis` 的特例。以下保留域上的直接余式证明。

商映射保持加法和乘法。由带余除法，每个 $g$ 唯一写成 $qf+r$，其中 $r=0$ 或 $\deg r<d$。加上 $f$ 的任意倍数只改商，不改余式。因此同一个陪集恰有一个这样的代表。

> 续见 proofs/imp.polynomial-quotient-basis.2.md
