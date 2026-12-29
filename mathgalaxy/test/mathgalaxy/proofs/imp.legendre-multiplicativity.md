# Euler 判别法给完全积性，平方根配对确定核与像
`imp.legendre-multiplicativity` · 推出 · strong 边 · 根 `../`

`thm.euler-criterion` Euler 判别法 + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 + `prop.quadratic-residue-count` 模奇素数的二次剩余计数 + `prop.zmodn-units` 剩余类环的单位群 → `prop.legendre-multiplicativity` Legendre 符号的完全积性

若 $a\equiv b\pmod p$，平方同余 $x^2\equiv a$ 与 $x^2\equiv b$ 的解集相同，且 $p$ 同时整除或同时不整除两者。因此符号只依赖于模 $p$ 的剩余类。

若 $p\mid a$ 或 $p\mid b$，$p\mid ab$，乘法等式两边均为零。否则由 Euclid 引理，$p\nmid ab$。记 $n=(p-1)/2$，对 $ab,a,b$ 使用 `thm.euler-criterion`：
$$\chi_p(ab)\equiv(ab)^n=a^nb^n\equiv\chi_p(a)\chi_p(b)\pmod p.$$
此时两端的符号都在 $\{1,-1\}$ 内，奇素数模下两值不同，从同余得到整数相等。

> 续见 proofs/imp.legendre-multiplicativity.2.md
