# imp.nat-arith-laws · implication · draft translation

prop.nat-arith-existence + thm.induction + prop.nat-well-order ⇒ thm.nat-arith-laws

Proving the laws in turn by induction from the recursion formulas

By `prop.nat-arith-existence`, the recursion formulas of `def.nat-arith` uniquely determine addition and multiplication. By `prop.nat-well-order`, the successor map is injective. Below we apply the induction principle to these operations.

**① $0 + n = n$** (induction on $n$): for $n = 0$, $0 + 0 = 0$; if $0 + n = n$, then $0 + S(n) = S(0 + n) = S(n)$.

**② $S(m) + n = S(m + n)$** (induction on $n$): for $n = 0$ both sides are $S(m)$; the inductive step is $S(m) + S(n) = S(S(m) + n) = S(S(m+n)) = S(m + S(n))$.

> continued in proofs/imp.nat-arith-laws.en.2.md
