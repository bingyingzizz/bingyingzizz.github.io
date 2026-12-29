# imp.cayley-hamilton · implication · draft translation

def.char-poly + thm.matrix-linear-map + prop.polynomial-ring-domain + prop.fraction-field-universal + prop.adjugate-identity ⇒ thm.cayley-hamilton

The characteristic polynomial and the adjugate $\implies$ Cayley–Hamilton

In dimension zero the identity operator is zero. Otherwise choose a basis, denote the matrix by $A$, and set $B=xI-A$. The polynomial ring $K[x]$ is an integral domain. Applying the classical adjugate identity over its fraction field $K(x)$ gives $B\operatorname{adj} B=\chi_A(x)I$. All entries lie in $K[x]$, and by injectivity of the natural embedding this is also a polynomial identity.

> continued in proofs/imp.cayley-hamilton.en.2.md
