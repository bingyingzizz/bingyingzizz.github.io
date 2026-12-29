# imp.spivak-cube-stokes · implication · draft translation

thm.fubini-tonelli + thm.ftc-riemann-part2 + def.integral-on-chain + def.boundary-operator + def.exterior-derivative ⇒ lem.single-cube-stokes

Integrating one-variable derivatives term by term $\implies$ Stokes’ formula on the cube

**(1) Expression.** Write $\eta$ uniquely according to which $\mathrm{d}x^{j}$ is omitted:

$$\eta = \sum_{j=1}^{k}(-1)^{j-1}f_{j}\,\mathrm{d}x^{1}\wedge\cdots\wedge\widehat{\mathrm{d}x^{j}}\wedge\cdots\wedge\mathrm{d}x^{k},$$

(The hat denotes omission of that factor.) Apply the definition of exterior differentiation term by term and wedge $\mathrm{d}f_{j}$ with the remaining factors. Only the $\partial_{j}f_{j}$ term survives, giving

> continued in proofs/imp.spivak-cube-stokes.en.2.md
