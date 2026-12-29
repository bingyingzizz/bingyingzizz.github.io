# 有限层单根提升与逆极限
`imp.hensel-p-adic-simple-root` · 推出 · strong 边 · 根 `../`

`lem.hensel-simple-congruence` Hensel 引理：单根逐级提升 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.formal-derivative` 形式导数 + `def.ring-hom` 环同态 → `thm.hensel-p-adic-simple-root` Hensel 引理：p 进单根提升

由有限商环同构，将每个模 $p^n\mathbb Z_p$ 的商识别为 $\mathbb Z/p^n\mathbb Z$，且这些识别与降模相容。令 $a_0\in\{0,\ldots,p-1\}$ 代表 $a$ 的模 $p$ 剩余类。

固定 $n\ge1$，把 $f$ 的每个系数取模 $p^n$ 的整数代表，得到整数系数多项式 $F_n\in\mathbb Z[X]$。直接在整数多项式环中取形式导数，仍是整数系数。因降模为环同态，且求导仅将系数乘相应的整数指数，模 $p^n$ 的多项式求值及形式导数求值都只依赖各系数和自变量的剩余类。特别地，

> 续见 proofs/imp.hensel-p-adic-simple-root.2.md
