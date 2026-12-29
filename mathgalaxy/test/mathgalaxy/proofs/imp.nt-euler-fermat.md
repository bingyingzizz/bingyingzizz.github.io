# 先取正余数，再把 Euler 定理用于素数模数
`imp.nt-euler-fermat` · 推出 · strong 边 · 根 `../`

`def.prime` 素数 + `def.euler-phi` Euler 函数 + `thm.euler-theorem` Euler 定理 + `prop.integer-congruence-laws` 同余的运算相容性 → `thm.fermat-little` Fermat 小定理

设 $p$ 是素数。由 `def.prime`，$1,\ldots,p-1$ 中每个数都与 $p$ 互素，而 $p$ 本身不与 $p$ 互素。因此由 `def.euler-phi` 得 $\varphi(p)=p-1$。

任取整数 $a$。若 $p\nmid a$，则 $\gcd(a,p)=1$，直接在 Euler 定理中取 $n=p$，得到 $a^{p-1}\equiv1\pmod p$。由同余与乘法的相容性，两边乘 $a$ 即得 $a^p\equiv a\pmod p$。

若 $p\mid a$，则 $a^p\equiv0\equiv a\pmod p$。故第二个同余式对一切整数 $a$ 成立。
