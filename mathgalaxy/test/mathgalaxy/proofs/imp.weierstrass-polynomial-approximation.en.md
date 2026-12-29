# imp.weierstrass-polynomial-approximation · implication · draft translation

thm.bernstein-approximation ⇒ thm.weierstrass-polynomial-approximation

After an affine substitution, apply Bernstein approximation separately to the real and imaginary parts

First suppose $f$ is real valued and $a<b$. The function $t\mapsto f(a+(b-a)t)$ is continuous on $[0,1]$, so its Bernstein polynomials converge uniformly to it. Substituting back the affine variable $t=(x-a)/(b-a)$ still gives polynomials with real coefficients. For $a=b$ take a constant.

For a general complex-valued $f$ approximate the real and imaginary parts separately by polynomials and combine them using the imaginary unit. The error is bounded by the sum of the two errors. ∎

> continued in proofs/imp.weierstrass-polynomial-approximation.en.2.md
