# imp.pi1-free-homotopy · implication · draft translation

**Homotopy equivalence.** Choose a continuous map $h:Y\to X$ with $h\circ f\simeq\mathrm{id}_X$ and $f\circ h\simeq\mathrm{id}_Y$. Write $y_0=f(x_0)$, $x_1=h(y_0)$ and $y_1=f(x_1)$. By `prop.relative-homotopy-equivalence`, homotopy is symmetric, so the preceding identity applies to the homotopy from $\mathrm{id}_X$ to $h\circ f$. Together with the functoriality of `prop.induced-homomorphism`,
$$h_*\circ f_*:\pi_1(X,x_0)\to\pi_1(X,x_1)$$
is a change-of-basepoint isomorphism, where $h_*:\pi_1(Y,y_0)\to\pi_1(X,x_1)$. Thus $h_*$ is surjective. Applying the same argument to the homotopy from $\mathrm{id}_Y$ to $f\circ h$ shows that the homomorphism $\pi_1(X,x_1)\to\pi_1(Y,y_1)$ c

> continued in proofs/imp.pi1-free-homotopy.en.5.md
