# imp.lim-functor · implication · draft translation

**Unique morphism.** By `def.limit`, the universal property of $\varprojlim G$ gives a unique $\varprojlim\alpha$ satisfying $\pi^{G}_{i}\circ\varprojlim\alpha = \alpha_{i}\circ\pi^{F}_{i}$ for every $i$.

**Functoriality.** Both $\varprojlim(1_{F})$ and $1_{\varprojlim F}$ satisfy $\pi^{F}_{i}\circ(-) = \pi^{F}_{i}$, so uniqueness makes them equal. Now let $\beta:G\implies H$. Then

$$\pi^{H}_{i}\circ\varprojlim\beta\circ\varprojlim\alpha=\beta_i\circ\pi^{G}_{i}\circ\varprojlim\alpha=\beta_i\circ\alpha_i\circ\pi^{F}_{i}.$$

> continued in proofs/imp.lim-functor.en.3.md
