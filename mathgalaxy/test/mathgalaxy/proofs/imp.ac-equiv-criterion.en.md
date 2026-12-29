# imp.ac-equiv-criterion · implication · draft translation

ax.choice + def.cat-equivalence + def.ff-faithful + def.essentially-surjective ⇒ thm.equivalence-criterion

Checking full faithfulness via a quasi-inverse and choosing a quasi-inverse using essential surjectivity

**Deriving both conditions from a quasi-inverse.** Suppose there are natural isomorphisms $\beta:GF\to 1_{\mathcal C}$ and $\varepsilon:FG\to 1_{\mathcal D}$. Every $Y$ is isomorphic to $F(GY)$, so $F$ is essentially surjective. For $f:X\to X'$, naturality gives
$$GF(f)=\beta_{X'}^{-1}f\beta_X.$$
The isomorphisms on both sides may be cancelled, so $F(f)$ determines $f$, i.e. $F$ is faithful. Similarly, $FG(h)=\varepsilon_{Y'}^{-1}h\varepsilon_Y$ shows that $G$ is faithful.

> continued in proofs/imp.ac-equiv-criterion.en.2.md
