# Contour Integral　`def.contour-integral`
English entry · root `../`
[in graph](../#n=def.contour-integral)　·　[Chinese page (authoritative)](./def.contour-integral.md)

$$\int_\gamma f(z)\,\mathrm{d}z := \int_a^b f(\gamma(t))\,\gamma'(t)\,\mathrm{d}t,$$

The right side is a complex-valued Riemann integral in the real parameter $t$. Separating real and imaginary parts ($f = u + iv$, $z = x + iy$) gives two real line integrals:

$$\int_\gamma f\,\mathrm{d}z = \int_\gamma (u\,\mathrm{d}x - v\,\mathrm{d}y) + i\int_\gamma (v\,\mathrm{d}x + u\,\mathrm{d}y).$$

When $\gamma$ is a closed curve write $\oint_\gamma$. For the partition-sum representation, reversal and length estimate see `prop.contour-sum-estimate`.

> continued in nodes/def.contour-integral.en.3.md
