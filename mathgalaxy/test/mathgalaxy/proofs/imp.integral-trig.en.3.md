# imp.integral-trig · implication · draft translation

**Step 3: Apply the residue theorem.** Denote the transformed integrand by $g(z)$. By the previous step, $g$ has no poles on the unit circle, so the integral equals $2\pi i \sum_{|a_k| < 1} \operatorname{Res}(g, a_k)$, summing only poles **inside** the circle.

**Step 4: Check an example.** For $a > 1$, after substitution,

$$\int_0^{2\pi}\frac{\mathrm{d}\theta}{a + \cos\theta} = \frac{2}{i}\oint_{|z|=1}\frac{\mathrm{d}z}{z^2 + 2az + 1}.$$

> continued in proofs/imp.integral-trig.en.4.md
