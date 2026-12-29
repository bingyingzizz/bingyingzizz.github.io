# imp.power-rules · implication · draft translation

def.power + thm.nat-arith-laws + thm.induction + prop.order-rules ⇒ prop.power-rules

Definition of powers $\implies$ the laws of exponents

**Nonnegative exponents.** Fix $m \ge 0$ and induct on $n$ to prove $a^{m+n} = a^{m}a^{n}$: when $n = 0$, both sides equal $a^{m}$; for the induction step $n \to n+1$, $a^{m+n+1} = a^{m+n}a = a^{m}a^{n}a = a^{m}a^{n+1}$.

For $(a^{m})^{n} = a^{mn}$, induct on $n$ using the preceding identity. For $(ab)^{n} = a^{n}b^{n}$, induct on $n$, using $ba=ab$ to commute adjacent factors repeatedly, first obtaining $b^na=ab^n$ and then combining powers with the same base.

> continued in proofs/imp.power-rules.en.2.md
