# imp.inverse-function-banach · implication · draft translation

**1. Reduction.** Let $\widetilde f(x) := A^{-1}\bigl( f(a + x) - f(a) \bigr)$, defined in a neighborhood of $0$ with values in $E$ (since $A^{-1}$ is bounded). It is $C^{1}$, $\widetilde f(0) = 0$, and $D\widetilde f(0) = A^{-1}A = I$. Translations and bounded invertible linear maps leave the conclusion unchanged, so it suffices to prove it for $E = F$, $a = 0$, $f(0) = 0$, and $Df(0) = I$. Write $\Phi := \mathrm{id} - f$; then $\Phi(0) = 0$ and $D\Phi(0) = 0$.

**2. A small ball.** Since $D\Phi$ is continuous, there exists $r > 0$ such that the closed ball $\overline{B}_{r} \subseteq U$, and $\|D\Phi(x)\| \le \frac12$ ($\|x\| \le r$).

> continued in proofs/imp.inverse-function-banach.en.3.md
