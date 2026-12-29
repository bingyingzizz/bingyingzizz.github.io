# imp.divisible-not-injective · implication · draft translation

def.divisible-module + def.injective-module + def.field-of-fractions + prop.polynomial-ring-domain + prop.polynomial-over-domain ⇒ ex.divisible-not-injective

Prescribe incompatible images on two generators, then evaluate at the origin

By `prop.polynomial-ring-domain`, $k[y]$ is an integral domain. By `prop.polynomial-over-domain`, $R=k[y][x]$ is also an integral domain, so the fraction field $K$ exists and the non-zero-divisors of $R$ are exactly its nonzero elements.

**Divisibility.** Take arbitrary $u\in K$ and nonzero $a\in R$. Since $a(u/a+R)=u+R$, multiplication by $a$ is surjective on $K/R$.

> continued in proofs/imp.divisible-not-injective.en.2.md
