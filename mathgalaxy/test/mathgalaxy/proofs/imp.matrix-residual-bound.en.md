# imp.matrix-residual-bound · implication · draft translation

prop.matrix-norm-basic + def.invertible-matrix + def.norm + def.matrix-condition-number ⇒ prop.matrix-residual-bound

Applying the inverse matrix to the residual

By $x-y=A^{-1}(b-Ay)$ and `prop.matrix-norm-basic`, we obtain $\|x-y\|\le\|A^{-1}\|\|b-Ay\|$. Since $b=Ax\ne0$, we have $0<\|b\|\le\|A\|\|x\|$. Multiplying by $1/\|x\|\le\|A\|/\|b\|$ gives the first inequality, using the definition of the matrix condition number. By the triangle inequality, $\|r\|\le\|\widehat r\|+\|r-\widehat r\|\le\|\widehat r\|+\eta$, and substitution gives the second bound.

[Chinese original](./imp.matrix-residual-bound.md)
