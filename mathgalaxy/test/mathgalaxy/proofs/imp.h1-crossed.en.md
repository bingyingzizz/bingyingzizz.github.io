# imp.h1-crossed · implication · draft translation

prop.group-cohom-compute + def.crossed-homomorphism + def.cohomology ⇒ thm.h1-crossed

Transposing the first two differentials of the standard resolution

By `prop.group-cohom-compute`, expanding the first two differentials of the bar cochain complex gives
$$\delta^0(m)(g)=gm-m,\qquad\delta^1(d)(g,h)=g d(h)-d(gh)+d(g).$$
By the definition of crossed homomorphisms, $\ker\delta^1=Z^1(G,M)$ and $\operatorname{im}\delta^0=B^1(G,M)$. The differentials are $R$-linear and satisfy $\delta^1\delta^0=0$, so these are the stated submodules and the quotient gives first cohomology. For trivial action, $\delta^0=0$, and the crossed homomorphism condition is the ordinary group homomorphism condition, yielding the final isomorphism.

[Chinese original](./imp.h1-crossed.md)
