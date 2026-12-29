# imp.spivak-chain-stokes · implication · draft translation

The three equalities are respectively the definition of $\partial I^{k}$, the definition of integration over a chain, and the definition of $\partial c$. Combining these gives $\int_{c}\mathrm{d}\omega = \int_{\partial c}\omega$.

**Chain case.** Let $c = \sum_{l}n_{l}c_{l}$. By linearity of both $\partial$ and $\int$ on chains (`prop.integral-chain-linear`),

$$\int_{\partial c}\omega = \sum_{l}n_{l}\int_{\partial c_{l}}\omega = \sum_{l}n_{l}\int_{c_{l}}\mathrm{d}\omega = \int_{c}\mathrm{d}\omega .$$

∎

[Chinese original](./imp.spivak-chain-stokes.md)
