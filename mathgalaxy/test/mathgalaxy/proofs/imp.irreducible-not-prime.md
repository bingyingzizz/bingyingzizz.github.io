# 用范数排除分解，再检验整除性
`imp.irreducible-not-prime` · 推出 · strong 边 · 根 `../`

`prop.ufd-prime-criterion` 唯一分解的素元判据 + `def.int-domain` 整环 + `def.irreducible-element` 不可约元 + `def.prime-element` 素元 + `def.ring-unit` 环的可逆元 → `ex.irreducible-not-prime` 不可约元未必是素元

写 $u=\sqrt{-5}$。$R$ 是 $\mathbb C$ 的子环，所以没有零因子。定义
$$N(a+bu)=(a+bu)(a-bu)=a^2+5b^2,\quad a,b\in\mathbb Z.$$
共轭保持乘法，故 $N(xy)=N(x)N(y)$。非零元的范数是正整数，单位的范数必为 $1$，反过来范数为 $1$ 时共轭就是逆元。

因 $N(2)=4$，$2$ 是非零非单位元。若 $2=xy$ 且两因子均非单位，则 $N(x)N(y)=4$ 迫使两个范数都是 $2$。但 $b\ne0$ 时 $a^2+5b^2\ge5$，$b=0$ 时 $a^2\ne2$，所以 $2$ 不可约。

> 续见 proofs/imp.irreducible-not-prime.2.md
