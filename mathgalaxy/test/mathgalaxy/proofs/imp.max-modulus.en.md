# imp.max-modulus · implication · draft translation

prop.holomorphic-mean-value + thm.cauchy-riemann + thm.evt ⇒ thm.max-modulus

Use the mean-value formula to propagate the maximum modulus throughout the connected domain

**Near a point attaining the maximum.** Suppose $M = \sup_\Omega |f|$ is attained at an **interior point** $z_0$ (that is, $|f(z_0)| = M$, and $M < \infty$). For any $r > 0$ with $\overline{B(z_0, r)} \subset \Omega$, the mean-value formula gives

$$M = |f(z_0)| = \left| \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\mathrm{d}\theta \right| \le \frac{1}{2\pi}\int_0^{2\pi} |f(z_0 + re^{i\theta})|\,\mathrm{d}\theta \le M.$$

> continued in proofs/imp.max-modulus.en.2.md
