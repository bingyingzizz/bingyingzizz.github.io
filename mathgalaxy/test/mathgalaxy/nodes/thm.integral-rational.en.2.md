# integrals of rational functions on the real line　`thm.integral-rational`
English entry · root `../`
[in graph](../#n=thm.integral-rational)　·　[Chinese page (authoritative)](./thm.integral-rational.md)

$$\int_{-\infty}^{\infty} R(x)\,\mathrm{d}x = 2\pi i \sum_{\operatorname{Im} a_k > 0} \operatorname{Res}(R, a_k),$$

The sum on the right includes all poles in the upper half-plane. Because $R$ is real-valued and its integral on the left is a **real number**, the sum of the residues must be **purely imaginary** (the factor $2\pi i$ brings it back to the real axis). For example, $R = 1/(1+x^{2})$ has just one upper-half-plane pole, at $i$. The value $\operatorname{Res}(R,\, i) = 1/(2i) = -i/2$ is indeed purely imaginary, and $2\pi i\cdot(-i/2) = \pi$.

> continued in nodes/thm.integral-rational.en.3.md
