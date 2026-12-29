# imp.rational-embedding · implication · draft translation

**Integers.** Set $j([a,b])=\nu(a)-\nu(b)$. If $[a,b]=[c,d]$, then $a+d=b+c$, so $\nu(a)-\nu(b)=\nu(c)-\nu(d)$. Thus $j$ is well defined. It plainly preserves addition, and $j([1,0])=1$. The identity
$$\nu(ac+bd)-\nu(ad+bc)=(\nu(a)-\nu(b))(\nu(c)-\nu(d)),$$
shows that it also preserves multiplication. If $[a,b]>0$, then $a>b$, and `prop.nat-order-arithmetic` gives $p\ne0$ such that $a=b+p$. Hence $j([a,b])=\nu(p)>0$. Every nonzero integer or its negative is positive, so $j$ is injective.

Any unital ring homomorphism $\mathbb Z\to K$ sends $1$ to $1$; by induction it agrees on the natural numbers with $\nu$, and taking differences shows that it equals $j$.

> continued in proofs/imp.rational-embedding.en.3.md
