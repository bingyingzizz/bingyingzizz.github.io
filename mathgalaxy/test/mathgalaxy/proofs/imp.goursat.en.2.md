# imp.goursat · implication · draft translation

**Local primitive.** Fix $p$ in an open disk within the domain of holomorphicity and put $F(z)=\int_{[p,z]}f(\zeta)\,d\zeta$. By Goursat's triangle lemma (or additivity of line-segment integrals in the collinear case), $F(w)-F(z)=\int_{[z,w]}f$. After subtracting $f(z)(w-z)$, the remainder has modulus at most $|w-z|\max_{\zeta\in[z,w]}|f(\zeta)-f(z)|$. By continuity, $F'=f$. Applying the chain rule and fundamental theorem of calculus piecewise along any piecewise $C^1$ curve in the disk shows that the integral depends only on its endpoints.

> continued in proofs/imp.goursat.en.3.md
