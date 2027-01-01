# imp.hurwitz · implication · draft translation

thm.rouche + thm.weierstrass-convergence + prop.zero-isolated + thm.evt ⇒ thm.hurwitz

Compare zero counts by applying Rouché's theorem near isolated zeros

By the Weierstrass convergence theorem the limit function $f$ is holomorphic. Suppose $f$ is not identically zero and $f(z_0)=0$. Construct the following inside any prescribed neighborhood of $z_0$.

**Step 1: Choose a small disk containing only this zero.** The zeros of a non-identically-zero holomorphic function are isolated. Take $r > 0$ such that $\overline{B(z_0, r)} \subset \Omega$ and $f$ has just one zero in $\overline{B(z_0, r)}$, namely $z_0$. Put

$$m := \min_{|z - z_0| = r} |f(z)| > 0$$

> continued in proofs/imp.hurwitz.en.2.md
