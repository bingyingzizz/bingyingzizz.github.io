# imp.kan-extension-exists · implication · draft translation

At $X'$, set $c_{(X,f)} := G(f)\circ\gamma_{X} : F(X) \to G(p(X)) \to G(X')$ for $(X, f) \in p\downarrow X'$. This is a cocone from the diagram $F\pi_{X'}$ to $G(X')$: if $u : (X,f)\to(Y,f')$, then $c_{(Y,f')}\circ F(u) = G(f')\gamma_{Y}F(u) = G(f')G(p(u))\gamma_{X} = G(f' \circ p(u))\gamma_{X} = G(f)\gamma_{X} = c_{(X,f)}$ (using naturality of $\gamma$). Hence there exists a unique $\widetilde{\gamma}_{X'} : (p_{!}F)(X') \to G(X')$ such that $\widetilde{\gamma}_{X'}\iota^{X'}_{(X,f)} = c_{(X,f)}$.

> continued in proofs/imp.kan-extension-exists.en.6.md
