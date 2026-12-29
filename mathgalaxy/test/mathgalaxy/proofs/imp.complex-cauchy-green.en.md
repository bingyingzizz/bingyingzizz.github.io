# imp.complex-cauchy-green · implication · draft translation

def.contour-integral + thm.cauchy-riemann + thm.stokes + thm.dct + thm.uniform-continuity-compact ⇒ lem.cauchy-green

Separating real and imaginary parts and applying Green’s formula $\implies$ Cauchy–Green identity

**Step 1: Separate into two real line integrals.** $f = u + iv$, $\mathrm{d}z = \mathrm{d}x + i\,\mathrm{d}y$, so

$$\int_{\partial\Omega} f\,\mathrm{d}z = \int_{\partial\Omega}(u\,\mathrm{d}x - v\,\mathrm{d}y) + i\int_{\partial\Omega}(v\,\mathrm{d}x + u\,\mathrm{d}y).$$

**Step 2: Apply Green's formula** $\oint_{\partial\Omega}(P\,\mathrm{d}x + Q\,\mathrm{d}y) = \iint_\Omega (Q_x - P_y)\,\mathrm{d}x\mathrm{d}y$ to both ($\partial\Omega$ positively oriented).

> continued in proofs/imp.complex-cauchy-green.en.2.md
