# imp.euler-product-specialization · implication · draft translation

prop.dirichlet-euler-product + def.dirichlet-character + def.dirichlet-l-function + def.riemann-zeta ⇒ thm.euler-product

Substitute the character modulo one in the general Euler product

The unique character modulo $1$ takes the value $1$ at every integer. By `def.dirichlet-l-function` and `def.riemann-zeta`, we therefore have $L(s,\chi)=\zeta(s)$. Substituting in `prop.dirichlet-euler-product` turns each factor into $(1-p^{-s})^{-1}$; the nonzero limit and absolute convergence carry over as well.

[Chinese original](./imp.euler-product-specialization.md)
