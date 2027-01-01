# imp.heineborel-bounded · implication (derived) · draft translation

def.compact + def.subspace-topology + prop.metric-continuity-equiv + cor.heine-borel ⇒ prop.continuous-bounded-on-compact

Prove compactness of the image using open covers, then obtain boundedness by the Heine–Borel theorem

If $X$ is empty, it suffices to take $M=0$. Otherwise, consider any open cover of $f(X)$. By `def.subspace-topology`, the members of the cover can be written as $f(X)\cap U_i$, where $U_i$ is open in $\mathbb R$. By `prop.metric-continuity-equiv`, $f^{-1}(U_i)$ is open in $X$, and these inverse images cover $X$.

> continued in proofs/imp.heineborel-bounded.en.2.md
