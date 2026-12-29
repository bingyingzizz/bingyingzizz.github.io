# 清分母、提出容度并比较两次表示
`imp.primitive-normalization` · 推出 · strong 边 · 根 `../`

`prop.ufd-gcd` 唯一分解整环是最大公因子整环 + `def.field-of-fractions` 分式域 + `def.polynomial-content` 多项式的容度与本原多项式 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.domain-cancellation` 整环的消去律 + `def.ufd` 唯一分解整环 + `def.associate-elements` 相伴元 + `def.domain-gcd` 整环的最大公因子 → `prop.primitive-normalization` 多项式的本原化与数乘唯一性

先将 $h$ 的有限多个系数的分母相乘，得 $d\in R\setminus\{0\}$ 使 $f=dh\in R[X]$。在唯一分解整环中对系数逐对取最大公因子，得到容度 $a$。由于 $f\ne0$，有 $a\ne0$。写 $f=af_0$。若 $s$ 整除 $f_0$ 的所有系数，则 $as$ 整除 $f$ 的所有系数，所以 $as\mid a$。由整环的消去律消去非零的 $a$，得 $s$ 是单位，故 $f_0$ 本原。取 $c=a/d$ 即可。若无须清分母，取 $d=1$。

> 续见 proofs/imp.primitive-normalization.2.md
