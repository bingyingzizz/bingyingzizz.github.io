# imp.hurwitz · implication · draft translation

thm.rouche + thm.weierstrass-convergence + prop.zero-isolated + thm.evt ⇒ thm.hurwitz

Compare zero counts by applying Rouché's theorem near isolated zeros

By the Weierstrass convergence theorem the limit function $f$ is holomorphic. Suppose $f$ is not identically zero.

**Step 1: Fix a closed disk on whose boundary the limit has no zeros.** Take $r>0$ such that $\overline{B(z_0, r)} \subset \Omega$ and $f$ has no zeros on its boundary. Put

$$m := \min_{|z - z_0| = r} |f(z)| > 0$$

(The continuous function $|f|$ attains its minimum on the compact circle, and there are no zeros there, so the minimum is positive.)

> continued in proofs/imp.hurwitz.en.2.md
