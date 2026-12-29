# imp.monic-factor-integer · implication · reviewed translation

prop.polynomial-ring-domain + thm.fundamental-arithmetic + prop.zmodn-field ⇒ lem.monic-factor-integer

Clear denominators and reduce modulo a prime

Choose the least positive integer $a$ such that $ag\in\mathbb Z[x]$ and the least positive integer $b$ such that $bh\in\mathbb Z[x]$.

**The coefficients of $ag$ have no common prime factor.** If a prime $p$ divides every coefficient of $ag$, then since $g$ is monic, $p$ divides the leading coefficient $a$. Hence $(a/p)g\in\mathbb Z[x]$, contradicting the minimality of $a$. The same argument applies to $bh$.

> continued in proofs/imp.monic-factor-integer.en.2.md
