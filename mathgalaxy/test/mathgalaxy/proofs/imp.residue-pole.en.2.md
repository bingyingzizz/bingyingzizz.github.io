# imp.residue-pole · implication · draft translation

This is a Laurent series centered at $a$ (valid in $0 < |z - a| < \varepsilon$), and it is the Laurent series of $f$ because Laurent coefficients are uniquely determined by the integral formula.

**Read off $c_{-1}$.** The condition $k - m = -1$ holds if and only if $k = m - 1$, and the corresponding coefficient is

$$c_{-1} = \frac{\psi^{(m-1)}(a)}{(m-1)!}.$$

By `prop.residue-laurent-coefficient`, $\operatorname{Res}(f, a) = c_{-1}$, giving the desired result.

**Simplification for $m = 1$.** $\operatorname{Res}(f, a) = \psi(a) = \lim_{z \to a}(z - a)f(z)$ ($\psi$ is continuous).

> continued in proofs/imp.residue-pole.en.3.md
