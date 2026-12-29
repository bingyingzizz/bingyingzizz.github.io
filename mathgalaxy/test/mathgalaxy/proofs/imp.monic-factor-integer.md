# 通分后模素数约化
`imp.monic-factor-integer` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.zmodn-field` 剩余类环的域判据 → `lem.monic-factor-integer` 整系数首一多项式的有理首一因子是整系数的

取最小正整数 $a$ 使 $ag\in\mathbb Z[x]$，最小正整数 $b$ 使 $bh\in\mathbb Z[x]$。

**$ag$ 的系数没有公共素因子。** 若素数 $p$ 整除 $ag$ 的所有系数，则因 $g$ 首一，$p$ 整除首项系数 $a$，于是 $(a/p)g\in\mathbb Z[x]$，与 $a$ 的最小性矛盾。$bh$ 同理。

> 续见 proofs/imp.monic-factor-integer.2.md
