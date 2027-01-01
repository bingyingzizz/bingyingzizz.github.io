# Poisson integral formula　`thm.poisson-formula`
English entry · root `../`
[in graph](../#n=thm.poisson-formula)　·　[Chinese page (authoritative)](./thm.poisson-formula.md)

> English: **reviewed** · reviewed by a second Codex agent; the Chinese page is authoritative.

layer 44 · theorem · cluster Harmonic Functions (`analysis.harmonic`) · Complex Analysis

## Statement · **reviewed**
The values of a harmonic function inside a disk are determined by its values on the boundary circle and are weighted averages of those values, with the Poisson kernel as weight.

Suppose $u$ is harmonic on the open disk $B(0, R)$. Then for $0 < r < R$ and $|z| < r$,

$$u(z) = \frac{1}{2\pi}\int_0^{2\pi} \frac{r^2 - |z|^2}{|r e^{i\theta} - z|^2}\, u(r e^{i\theta})\,\mathrm{d}\theta.$$

> continued in nodes/thm.poisson-formula.en.2.md
