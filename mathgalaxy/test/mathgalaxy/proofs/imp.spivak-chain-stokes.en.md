# imp.spivak-chain-stokes · implication · draft translation

prop.pullback-form-manifold + lem.single-cube-stokes + def.integral-on-chain + def.boundary-operator + prop.integral-chain-linear ⇒ thm.stokes-chain

Pullback to the cube and the formula there $\implies$ Stokes’ theorem for chains

**Cube case.** Let $c$ be a $k$-cube and $\omega$ a $(k-1)$-form defined on a neighborhood of $c(I^{k})$. Set $\eta := c^{\ast}\omega$. By `prop.pullback-form-manifold`, pullback commutes with exterior differentiation ($c^{\ast}\mathrm{d} = \mathrm{d}c^{\ast}$), so

$$\int_{c}\mathrm{d}\omega = \int_{I^{k}}c^{\ast}\mathrm{d}\omega = \int_{I^{k}}\mathrm{d}(c^{\ast}\omega) = \int_{I^{k}}\mathrm{d}\eta .$$

> continued in proofs/imp.spivak-chain-stokes.en.2.md
