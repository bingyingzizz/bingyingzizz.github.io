# 中国剩余定理：用 Bézout 造出「单位分解」
`imp.nt-crt` · 推出 · strong 边 · 根 `../`

`thm.bezout` Bézout 恒等式 + `thm.int-division` 整数的带余除法 + `prop.integer-congruence-laws` 同余的运算相容性 + `def.zmodn` 剩余类环 + `def.congruence` 同余 + `prop.integer-divisibility-laws` 整除的基本性质 + `def.ring-hom` 环同态 → `thm.crt` 中国剩余定理（整数）

由于 $n_i\mid N$，两个整数若模 $N$ 同余，便模每个 $n_i$ 同余。因此逐坐标取剩余类与代表元的选取无关。剩余类的加法和乘法由代表元计算，且 $[1]$ 映到各分量均为 $[1]$ 的元，故此映射是环同态。上述构造证明它是满射。由带余除法，模任意正整数 $m$ 的剩余类恰以 $0,1,\ldots,m-1$ 为代表。故源、靶都是恰有 $N$ 个元素的有限集，满射也是单射。这既给出环同构，也给出解模 $N$ 的唯一性。
