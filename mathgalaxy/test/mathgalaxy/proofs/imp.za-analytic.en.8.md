# imp.za-analytic · implication · draft translation

**General case.** Take finitely many algebra generators of $A$, obtaining the surjection $R=\mathbb Z[X_1,\ldots,X_n]\twoheadrightarrow A$. Since $R$ is Noetherian, $A$ is a finitely presented $R$-module. By a finite free presentation and the exactness of products (computed sectionwise on Stonean test spaces),
$$(\prod_I R)\otimes_R A\cong\prod_I A.$$
The same computation with a termwise finite free resolution gives vanishing of higher Tor. This yields $A_{\blacksquare}=(A,R)_{\blacksquare}$ and reduces the problem to polynomial rings. Induct on the number of variables, passing at each step from $R_0=\mathbb Z[X_1,\ldots,X_{n-1}]$ to $R_0[X_n]$, replacing the boundary ring with $R_0((X_n^{-1}))$.

> continued in proofs/imp.za-analytic.en.9.md
