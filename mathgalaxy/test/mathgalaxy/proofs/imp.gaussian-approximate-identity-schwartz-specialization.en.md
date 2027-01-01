# imp.gaussian-approximate-identity-schwartz-specialization · implication · draft translation

thm.gaussian-approximate-identity-uniform + lem.schwartz-integrable-bounded + thm.mvt ⇒ cor.approximate-identity-schwartz

Specialization using boundedness and uniform continuity of Schwartz functions

If $f\in\mathcal S(\mathbb R)$, by `lem.schwartz-integrable-bounded` both $M=\sup|f|$ and $L=\sup|f'|$ are finite. Applying `thm.mvt` separately to the real and imaginary parts gives $|f(x)-f(y)|\le2L|x-y|$, hence uniform continuity. Thus `thm.gaussian-approximate-identity-uniform` applies directly, and the convolution integral agrees with the original Schwartz definition.

[Chinese original](./imp.gaussian-approximate-identity-schwartz-specialization.md)
