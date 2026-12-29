# imp.rouche · implication · draft translation

thm.argument-principle + thm.uniform-continuity-compact + prop.contour-sum-estimate + thm.ivt ⇒ thm.rouche

Argument principle $\implies$ Rouché’s theorem

**Step 1: Connect $f$ and $f + g$.** For $t \in [0, 1]$ put $h_t := f + t g$. On $\gamma$,

$$|h_t| \ge |f| - t|g| \ge |f| - |g| > 0,$$

Therefore each $h_t$ is zero-free on $\gamma$, and the argument principle applies for every $t$.

**Step 2: The zero count is integer-valued.** Put

$$N(t) := \frac{1}{2\pi i}\oint_{\gamma} \frac{h_t'(z)}{h_t(z)}\,\mathrm{d}z.$$

By the argument principle, $N(t)$ is the number of zeros of $h_t$ inside $\gamma$, counted with multiplicities, hence an integer.

> continued in proofs/imp.rouche.en.2.md
