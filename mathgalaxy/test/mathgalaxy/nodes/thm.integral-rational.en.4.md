# integrals of rational functions on the real line　`thm.integral-rational`
English entry · root `../`
[in graph](../#n=thm.integral-rational)　·　[Chinese page (authoritative)](./thm.integral-rational.md)

**Second calculation**

$$\int_{-\infty}^{\infty} \frac{\mathrm{d}x}{x^4 + 1} = \frac{\pi}{\sqrt{2}}.$$

The roots of $x^4 + 1$ are $e^{i\pi/4}, e^{3i\pi/4}$ in the upper half-plane and their conjugates.

For $R = 1/(z^4+1)$, writing $R = p/q$ with $q$ having a simple zero at $a$, the simple-pole residue formula gives $\operatorname{Res}(R, a) = 1/(4a^3) = -a/4$ since $a^4 = -1$.

Adding the two residues gives

$$\sum \operatorname{Res} = -\frac{1}{4}\left( e^{i\pi/4} + e^{3i\pi/4} \right) = -\frac{1}{4}\cdot\frac{\sqrt{2}}{2}\cdot 2i = -\frac{\sqrt{2}}{4}\, i,$$

> continued in nodes/thm.integral-rational.en.5.md
