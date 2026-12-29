# imp.natural-iso-pointwise · implication · draft translation

prop.natural-composition + def.natural-transformation + def.isomorphism ⇒ prop.natural-iso-pointwise

Invert each component and then check the naturality square

By `prop.natural-composition`, composition and identities in the functor category are computed componentwise. Thus if $\beta$ is inverse to $\alpha$, then $\beta_X\alpha_X=1_{F(X)}$ and $\alpha_X\beta_X=1_{G(X)}$, so each $\alpha_X$ is an isomorphism and $\beta_X=(\alpha_X)^{-1}$.

> continued in proofs/imp.natural-iso-pointwise.en.2.md
