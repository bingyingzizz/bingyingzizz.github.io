# Möbius inversion　`thm.mobius-inversion`
English entry · root `../`
[in graph](../#n=thm.mobius-inversion)　·　[Chinese page (authoritative)](./thm.mobius-inversion.md)

$$g(n) = \sum_{d \mid n} f(d)\quad \forall n \qquad \iff \qquad f(n) = \sum_{d \mid n} \mu(d)\, g\!\left(\frac{n}{d}\right) \quad \forall n .$$
The inversion formula thus recovers the original function from the sums of its values over all positive divisors. For example, by `prop.euler-phi-divisor-sum` we have $\sum_{d\mid n}\varphi(d)=n$, so
$$\varphi(n)=\sum_{d\mid n}\mu(d)\frac{n}{d}.$$
All sums here are finite; no interchange of infinite series is involved.

## Statement · **reviewed**
Let $f, g : \mathbb{N}^{+} \to \mathbb{C}$. Then

> continued in nodes/thm.mobius-inversion.en.3.md
