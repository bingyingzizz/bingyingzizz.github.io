# Legendre's formula: the exponent of a prime in a factorial　`prop.legendre-factorial`
English entry · root `../`
[in graph](../#n=prop.legendre-factorial)　·　[Chinese page (authoritative)](./prop.legendre-factorial.md)

## Statement · **reviewed**
Let $p$ be a prime and $m\ge0$ an integer. Then
$$\operatorname{ord}_p(m!)=\sum_{k\ge1}\left\lfloor\frac{m}{p^k}\right\rfloor.$$
All terms for which $p^k>m$ vanish, so the sum on the right is finite.

## Notes · **reviewed**
For $p=2$ and $m=10$, the exponent is $5+2+1=8$. For each prime $p$, multiply both sides by $\log p$ and sum over the primes to recover the expansion in `prop.mangoldt-divisor-sum` for $\log(m!)$.

## Incoming relations and proofs

> continued in nodes/prop.legendre-factorial.en.3.md
