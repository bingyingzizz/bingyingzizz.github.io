# Wilson 定理：把单位群的元素两两配对成逆
`imp.nt-wilson` · 推出 · strong 边 · 根 `../`

`prop.zmodn-field` 剩余类环的域判据 + `prop.root-bound` 根的个数不超过次数 + `def.factorial` 阶乘 + `def.prime` 素数 + `def.zmodn` 剩余类环 + `def.congruence` 同余 + `prop.integer-divisibility-laws` 整除的基本性质 → `cor.wilson` Wilson 定理

**逆向的反证：合数 $n$ 不满足同余式。** 设 $n\ge2$ 为合数，要证 $(n-1)!\not\equiv-1\pmod n$。
- $n=4$：$3!=6\equiv2\not\equiv3$。
- $n>4$ 且 $n=ab$，$1<a<b<n$：$a,b$ 是 $1,\ldots,n-1$ 中两个不同的因子，故 $ab=n\mid(n-1)!$。
- $n>4$ 且所有非平凡正因子分解的两个因子均相等，则 $n=p^2$ 且 $p$ 是素数；若平方根为合数，取其真因子就会给出不等的因子分解。因 $n=4$ 已处理，故 $p\ge3$：$p<2p\le p^2-1$（$p\ge3$），所以 $p$ 与 $2p$ 是 $1,\ldots,n-1$ 中两个不同的因子，$2p^2\mid(n-1)!$，从而 $n\mid(n-1)!$。

> 续见 proofs/imp.nt-wilson.3.md
