# Möbius inversion　`thm.mobius-inversion`
English entry · root `../`
[in graph](../#n=thm.mobius-inversion)　·　[Chinese page (authoritative)](./thm.mobius-inversion.md)

$$g(n) = \sum_{d \mid n} f(d)\quad \forall n \qquad \iff \qquad f(n) = \sum_{d \mid n} \mu(d)\, g\!\left(\frac{n}{d}\right) \quad \forall n .$$

## Notes · **reviewed**
The inversion formula recovers a function from its sums over positive divisors. For example, by `prop.euler-phi-divisor-sum` we have $\sum_{d\mid n}\varphi(d)=n$, so
$$\varphi(n)=\sum_{d\mid n}\mu(d)\frac{n}{d}.$$
All sums here are finite; no interchange of infinite series is involved.

## Incoming relations and proofs

- [dep.thm-mobius-inversion-divides](../proofs/dep.thm-mobius-inversion-divides.en.md) · definition (draft)

> continued in nodes/thm.mobius-inversion.en.4.md
