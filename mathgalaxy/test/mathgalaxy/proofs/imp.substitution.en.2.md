# imp.substitution · implication · draft translation

$$\frac{d}{dt} G\bigl(\varphi(t)\bigr) = G'\bigl(\varphi(t)\bigr)\,\varphi'(t) = f\bigl(\varphi(t)\bigr)\,\varphi'(t)$$

The right-hand function is continuous and bounded on the compact interval by the extreme value theorem, hence integrable. Apply Newton–Leibniz to it on $[\alpha, \beta]$:

$$\int_{\alpha}^{\beta} f\bigl(\varphi(t)\bigr)\varphi'(t)\,\mathrm{d}t = G\bigl(\varphi(\beta)\bigr) - G\bigl(\varphi(\alpha)\bigr) = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,\mathrm{d}x$$

The final step uses Newton–Leibniz again ($G$ is a primitive of $f$). ∎

> continued in proofs/imp.substitution.en.3.md
