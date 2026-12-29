# imp.wellorder-comparison · implication · draft translation

**Part 2.** By `thm.wellorder-ordinal`, choose ordinals $\alpha,\beta$ and order isomorphisms $\varphi:V\to\alpha$ and $\psi:W\to\beta$.

First compute the order types of the proper initial segments of $W$. By `lem.wellorder-initial-segment`, these are exactly the various $W_{<w}$. The map $\psi$ sends $W_{<w}$ onto the elements of $\beta$ preceding $\psi(w)$, and by `lem.ordinal-elements` these elements form precisely the ordinal $\psi(w)$. Thus the order type of $W_{<w}$ is $\psi(w)$. Since $\psi$ is a bijection onto $\beta$, each element of $\beta$ is the order type of exactly one proper initial segment $W_{<w}$.

> continued in proofs/imp.wellorder-comparison.en.4.md
