# imp.grothendieck-two-filtrations · implication · draft translation

Take an injective resolution $M\to I^\bullet$ and put $K=F(I^\bullet)$. It is concentrated in nonnegative degrees, and by `def.right-derived-functor`, $H^q(K)=R^qF(M)$. For the left exact additive functor $G$ and the bounded-below complex $K$, apply `prop.hypercohomology-spectral` to obtain a convergent spectral sequence
$$E_2^{p,q}=R^pG(R^qF(M))\Longrightarrow H^{p+q}(RG(K)).$$
When $q<0$, one has $H^q(K)=0$. By `prop.right-derived-zero-left-exact`, when $p<0$, the value of $R^pG$ on an object is zero. Hence this is a first-quadrant spectral sequence.

> continued in proofs/imp.grothendieck-two-filtrations.en.3.md
