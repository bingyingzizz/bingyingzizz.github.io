# imp.bezout-irreducible-prime · implication · draft translation

prop.bezout-gcd + def.irreducible-element + def.prime-element + def.associate-elements + def.ring-unit ⇒ prop.bezout-irreducible-prime

Multiplying the coprimality relation by the other factor

Let $p$ be irreducible and suppose $p\mid ab$. If $p\mid a$ the conclusion already holds. Otherwise, by the two-element criterion for Bézout domains, take $d=up+va$ as a greatest common divisor of $p,a$. Write $p=dr$. If $r$ is a unit, then $p$ and $d$ are associates, and $d\mid a$ gives $p\mid a$, a contradiction. Thus $d$ is a unit. The right side of $db=upb+vab$ is divisible by $p$; multiplying by $d^{-1}$ yields $p\mid b$.

[Chinese original](./imp.bezout-irreducible-prime.md)
