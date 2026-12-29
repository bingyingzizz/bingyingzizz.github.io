# imp.euclid-prime-divisor · implication · draft translation

def.prime + thm.bezout + prop.integer-divisibility-laws ⇒ lem.euclid-prime-divisor

Eliminating a factor via Bézout's identity for coprime integers

If $p$ is prime and $p\nmid a$, the only positive common divisor of $p$ and $a$ is $1$. By Bézout's identity there exist $u,v\in\mathbb Z$ such that $up+va=1$. Multiplying by $b$ gives $b=upb+vab$; both terms on the right are divisible by $p$, so $p\mid b$.

Conversely, if $p$ is composite, write $p=ab$ with $1<a,b<p$. Then $p$ divides the product but neither factor, contradicting the product criterion.

[Chinese original](./imp.euclid-prime-divisor.md)
