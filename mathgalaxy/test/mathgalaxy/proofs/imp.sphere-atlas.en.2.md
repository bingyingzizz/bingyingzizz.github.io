# imp.sphere-atlas · implication · draft translation

The two poles are closed singletons, and their open complements cover the sphere. Use $\varepsilon=1,-1$ to denote respectively omission of the north and south poles. By `def.unit-sphere`, $\|y\|^2=1-t^2$, so that $u=y/(1-\varepsilon t)$ satisfies $\|u\|^2=(1+\varepsilon t)/(1-\varepsilon t)$. Solving gives the inverse formula
$$u\longmapsto\frac{(2u,\varepsilon(\|u\|^2-1))}{1+\|u\|^2}.$$
Since $4s+(s-1)^2=(1+s)^2$ with $s=\|u\|^2$, the resulting point lies on the sphere and differs from the omitted pole. Substitution in the original formula returns $u$. The denominators in both directions are nonzero, and by `prop.subspace-continuity` the maps are continuous. Switching to the other chart gives $u/\|u\|^2$, which is smo

> continued in proofs/imp.sphere-atlas.en.3.md
