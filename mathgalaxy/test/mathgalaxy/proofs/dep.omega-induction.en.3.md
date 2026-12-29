# dep.omega-induction · implication · reviewed translation

**Construction of the function.** Use separation in $\omega\times A$ to define a relation $R$. A pair belongs to $R$ exactly when it belongs to every subset containing $(0,a_0)$ and closed under $T(x,y)=(s(x),F(y))$. At least one such subset exists, namely the entire product. The relation $R$ itself contains the initial pair and is closed under $T$. By separation form $R'= \{(0,a_0)\}\cup T[R]$, defining the image inside the product by existential quantification. From $R'\subseteq R$ we obtain $T[R']\subseteq T[R]\subseteq R'$, so by minimality $R=R'$.

> continued in proofs/dep.omega-induction.en.4.md
