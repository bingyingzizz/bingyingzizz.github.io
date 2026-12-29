# imp.lim-functor · implication · draft translation

def.limit + def.natural-transformation ⇒ thm.lim-functor

Constructing the unique cone map by naturality

**Cone.** The chosen projections $\pi^{F}_{i} : \varprojlim F \to F(i)$ form a universal cone over $F$. In $I$, for an arrow $u:i\to j$, the naturality equation in `def.natural-transformation` and the cone condition give

$$G(u)\circ\alpha_{i}\circ\pi^{F}_{i} = \alpha_{j}\circ F(u)\circ\pi^{F}_{i} = \alpha_{j}\circ\pi^{F}_{j}.$$

Thus the maps $\alpha_{i}\circ\pi^{F}_{i}$ form a cone with vertex $\varprojlim F$ over $G$.

> continued in proofs/imp.lim-functor.en.2.md
