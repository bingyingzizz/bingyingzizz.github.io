# Euler 判别法给完全积性，平方根配对确定核与像
`imp.legendre-multiplicativity` · 推出 · strong 边 · 根 `../`

`thm.euler-criterion` Euler 判别法 + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 + `prop.quadratic-residue-count` 模奇素数的二次剩余计数 + `prop.zmodn-units` 剩余类环的单位群 → `prop.legendre-multiplicativity` Legendre 符号的完全积性

由 `prop.zmodn-units`，模 $p$ 的单位是非零类，故符号在单位群上的值属于乘法群 $\{1,-1\}$；由乘法等式，这是群同态。非零平方的符号是 $1$，二次非剩余的符号是 $-1$。根据 `prop.quadratic-residue-count`，两者各有至少一个，故同态满射，且其核为非零平方。核为子群：单位元为平方，两个平方的乘积及平方的逆元仍为平方。将 $\{1,-1\}$ 嵌入 $\mathbb C^\times$，该同态给出一维复表示，非单位处补零即为 Dirichlet 特征标；因取实值且存在符号为 $-1$ 的单位，它是非主实特征标。又 $\chi_p(1)=1$，所以限制到正整数是完全积性

> 续见 proofs/imp.legendre-multiplicativity.3.md
