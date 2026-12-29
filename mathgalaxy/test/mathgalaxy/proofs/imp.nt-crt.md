# 中国剩余定理：用 Bézout 造出「单位分解」
`imp.nt-crt` · 推出 · strong 边 · 根 `../`

`thm.bezout` Bézout 恒等式 + `thm.int-division` 整数的带余除法 + `prop.integer-congruence-laws` 同余的运算相容性 + `def.zmodn` 剩余类环 + `def.congruence` 同余 + `prop.integer-divisibility-laws` 整除的基本性质 + `def.ring-hom` 环同态 → `thm.crt` 中国剩余定理（整数）

模 $1$ 的同余式对所有整数成立，且相应分量只有一个元素。略去这些分量不改变 $N$，也不改变解集。若全部略去，则 $N=1$，两端都只有一个元素，结论成立。以下设所有模数均大于一。

令 $M_i=\prod_{j\ne i}n_j$，空积取 $1$。对每个 $j\ne i$，Bézout 等式给出 $n_j$ 模 $n_i$ 的乘法逆元。把这些等式模 $n_i$ 相乘，得到整数 $u_i$ 使 $u_iM_i\equiv1\pmod{n_i}$。令 $e_i=u_iM_i$，则对 $j\ne i$ 有 $e_i\equiv0\pmod{n_j}$，故 $x=\sum_i a_i e_i$ 满足全部同余式。

> 续见 proofs/imp.nt-crt.2.md
