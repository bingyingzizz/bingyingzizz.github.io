# imp.spivak-cube-stokes · implication · draft translation

$$\mathrm{d}\eta = \sum_{j=1}^{k}\partial_{j}f_{j}\,\mathrm{d}x^{1}\wedge\cdots\wedge\mathrm{d}x^{k}.$$

**(2) Left-hand side.** The derivatives of the coefficients are continuous on the compact cube and hence absolutely integrable. Use `thm.fubini-tonelli` to perform the integration in $x^{j}$ first, then apply `thm.ftc-riemann-part2`:

$$\int_{I^{k}}\mathrm{d}\eta = \sum_{j=1}^{k}\Bigl[\int_{I^{k-1}}f_{j}\big|_{x^{j}=1}-\int_{I^{k-1}}f_{j}\big|_{x^{j}=0}\Bigr],$$

Each $I^{k-1}$ uses the original order of the remaining $k-1$ coordinates.

**(3) Right-hand side.** Pull back to each face according to the definition of $\partial I^{k}$.

> continued in proofs/imp.spivak-cube-stokes.en.3.md
