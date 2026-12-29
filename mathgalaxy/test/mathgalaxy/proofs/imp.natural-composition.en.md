# imp.natural-composition · implication · draft translation

def.natural-transformation + def.universe + prop.universe-closure ⇒ prop.natural-composition

Paste naturality squares and encode component families as functions

Take natural transformations $\alpha:F\to G$ and $\beta:G\to H$. Any $f:X\to Y$ satisfies
$$H(f)\beta_X\alpha_X=\beta_YG(f)\alpha_X=\beta_Y\alpha_Y F(f),$$
The two steps use the naturality of $\beta$ and $\alpha$, respectively. This verifies the naturality of $(\beta\alpha)_X=\beta_X\alpha_X$. Identity components satisfy $F(f)1_{F(X)}=1_{F(Y)}F(f)$. Associativity and unit laws for composition follow componentwise from the category axioms of $\mathcal D$.

> continued in proofs/imp.natural-composition.en.2.md
