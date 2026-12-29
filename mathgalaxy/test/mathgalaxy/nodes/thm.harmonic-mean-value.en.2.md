# mean value property of harmonic functions　`thm.harmonic-mean-value`
English entry · root `../`
[in graph](../#n=thm.harmonic-mean-value)　·　[Chinese page (authoritative)](./thm.harmonic-mean-value.md)

Let $u$ be harmonic on $B(a, R)$ and let $0 < r < R$. Then
$$u(a) = \frac{1}{2\pi}\int_0^{2\pi} u(a + r e^{i\theta})\,\mathrm{d}\theta,$$
and the area mean is given by
$$u(a) = \frac{1}{\pi r^2}\iint_{B(a, r)} u(x, y)\,\mathrm{d}x\,\mathrm{d}y.$$

## Notes · **draft**
For points away from the center, the Poisson formula gives the corresponding weighted average. The mean value property can also be used to prove the maximum principle for harmonic functions.

Conversely, the circle mean value formula implies harmonicity; see `thm.mean-value-characterization`.

> continued in nodes/thm.harmonic-mean-value.en.3.md
