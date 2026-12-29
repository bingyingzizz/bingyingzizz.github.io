# 有限层单根提升与逆极限
`imp.hensel-p-adic-simple-root` · 推出 · strong 边 · 根 `../`

`lem.hensel-simple-congruence` Hensel 引理：单根逐级提升 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.formal-derivative` 形式导数 + `def.ring-hom` 环同态 → `thm.hensel-p-adic-simple-root` Hensel 引理：p 进单根提升

$$F_n(a_0)\equiv0\pmod p,\qquad F_n'(a_0)\not\equiv0\pmod p.$$

由有限层单根逐级提升，恰有一个模 $p^n$ 的剩余类 $b_n$ 满足 $b_n\equiv a_0\pmod p$ 和 $F_n(b_n)\equiv0\pmod{p^n}$。这也正是 $f$ 在该有限商环中指定模 $p$ 类内的唯一根；因此 $b_n$ 不依赖于系数代表元的选取。把 $b_{n+1}$ 降模 $p^n$，仍为这一类内的根，故由唯一性得 $b_{n+1}\equiv b_n\pmod{p^n}$。

> 续见 proofs/imp.hensel-p-adic-simple-root.3.md
