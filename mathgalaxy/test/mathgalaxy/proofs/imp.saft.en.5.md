# imp.saft · implication · draft translation

**Claim: $(F(X), \eta_{X})$ is an initial object of $X \downarrow G$.** Existence: for any $(Y_{0}, f)$, $\pi := \pi_{(Y_{0},f)} : F(X)\to Y_{0}$ satisfies $G(\pi)\eta_{X}=f$, so it is a morphism from $(F(X),\eta_{X})$ to $(Y_{0}, f)$ in the comma category.

Uniqueness. Let $A=(F(X),\eta_X)$. Each projection $\pi_B:A\to B$ is a morphism in the comma category. Applying compatibility of the limit cone to this morphism yields $\pi_B\pi_A=\pi_B$. By uniqueness in the universal property of the limit, $\pi_A=1_{F(X)}$. Applying compatibility again to any comma-category morphism $u:A\to B$ yields $u=u\pi_A=\pi_B$.

> continued in proofs/imp.saft.en.6.md
