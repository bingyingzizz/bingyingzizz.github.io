# Wilson 定理：把单位群的元素两两配对成逆
`imp.nt-wilson` · 推出 · strong 边 · 根 `../`

`prop.zmodn-field` 剩余类环的域判据 + `prop.root-bound` 根的个数不超过次数 + `def.factorial` 阶乘 + `def.prime` 素数 + `def.zmodn` 剩余类环 + `def.congruence` 同余 + `prop.integer-divisibility-laws` 整除的基本性质 → `cor.wilson` Wilson 定理

于是对 $n>4$ 的合数有 $(n-1)!\equiv0\not\equiv-1\pmod n$（$n>1$）；$n=4$ 已单独验证余 $2$。因此 $(n-1)!\equiv-1\pmod n$ 推出 $n$ 是素数。$\blacksquare$
