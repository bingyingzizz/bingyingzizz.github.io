# imp.derived-h0-from-de-rham · implication (derived) · draft translation

thm.de-rham + def.singular-cohomology + def.singular-homology + prop.path-components-vs-connected ⇒ thm.de-rham-h0

The case $k=0$ of de Rham’s theorem gives one real coordinate for each connected component

The de Rham theorem gives a natural isomorphism for $k = 0$:

$$\Phi^{0} : H^{0}_{\mathrm{dR}}(M) \longrightarrow H^{0}_{\mathrm{sing}}(M;\mathbb{R}), \qquad [\omega] \longmapsto \Bigl[c\mapsto \int_{c}\omega\Bigr].$$

**Compute the right-hand side directly.** By `def.singular-cohomology` and `def.singular-homology`, singular $0$-chains are formal sums of points, so a cochain of degree $0$ is simply a function assigning a real number to each point. For a path $\sigma$,

> continued in proofs/imp.derived-h0-from-de-rham.en.2.md
