# Möbius 反演　`thm.mobius-inversion`　·　续页（第 2 页）
[在星图里打开](../#n=thm.mobius-inversion)　·　第 1 页 [nodes/thm.mobius-inversion.md](./thm.mobius-inversion.md)

## English abstract · reviewed by Diamond internal /root/en_e_author (2026-12-30) · Chinese is authoritative（续）
Let $f, g : \mathbb{N}^{+} \to \mathbb{C}$. Then

$$g(n) = \sum_{d \mid n} f(d)\quad \forall n \qquad \iff \qquad f(n) = \sum_{d \mid n} \mu(d)\, g\!\left(\frac{n}{d}\right) \quad \forall n .$$
The inversion formula thus recovers the original function from the sums of its values over all positive divisors. For example, by `prop.euler-phi-divisor-sum` we have $\sum_{d\mid n}\varphi(d)=n$, so
$$\varphi(n)=\sum_{d\mid n}\mu(d)\frac{n}{d}.$$
All sums here are finite; no interchange of infinite series is involved.

> 续见 [nodes/thm.mobius-inversion.3.md](./thm.mobius-inversion.3.md)
