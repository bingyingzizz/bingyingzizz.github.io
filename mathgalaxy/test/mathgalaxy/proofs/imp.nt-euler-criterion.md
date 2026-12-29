# Fermat 小定理与多项式根数判别非零平方
`imp.nt-euler-criterion` · 推出 · strong 边 · 根 `../`

`thm.fermat-little` Fermat 小定理 + `prop.root-bound` 根的个数不超过次数 + `prop.zmodn-field` 剩余类环的域判据 + `prop.quadratic-residue-count` 模奇素数的二次剩余计数 → `thm.euler-criterion` Euler 判别法

设 $p$ 为奇素数、$p\nmid a$，令 $n=(p-1)/2$。由 Fermat 小定理，$a^{2n}\equiv1\pmod p$。模 $p$ 的剩余类环是域，所以 $x^2-1=(x-1)(x+1)$ 的根只能为 $1$ 或 $-1$，从而 $a^n\equiv\pm1\pmod p$。

若 $a\equiv b^2\pmod p$，则 $b$ 为非零类，由 Fermat 小定理，$a^n\equiv b^{p-1}\equiv1\pmod p$。

由 `prop.quadratic-residue-count`，非零二次剩余恰有 $n$ 个不同类。以上论证说明这些类都满足 $x^n-1=0$。域上非零多项式 $x^n-1$ 的根至多有 $n$ 个（`prop.root-bound`），故其根已全部列出。若 $a$ 是非剩余，$a^n\not\equiv1\pmod p$，只能为 $-1$。结合 Legendre 符号定义即得判别法。
