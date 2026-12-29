# 按模数的正因数判别非零类是否可逆
`imp.zmodn-field` · 推出 · strong 边 · 根 `../`

`prop.zmodn-units` 剩余类环的单位群 + `def.field` 域 + `def.prime` 素数 → `prop.zmodn-field` 剩余类环的域判据

模 $1$ 时零与单位元重合，故不是域。若 $n$ 是素数，每个非零类的代表元都不被 $n$ 整除，故与 $n$ 互素而可逆，所得非零交换环是域。若 $n$ 为合数，取正因数 $a$ 满足 $1<a<n$。则 $[a]$ 非零而 $\gcd(a,n)=a>1$，所以它不可逆。
