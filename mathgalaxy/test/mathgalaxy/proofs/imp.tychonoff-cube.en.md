# imp.tychonoff-cube · implication · draft translation

def.completely-regular-space + def.product-topology + def.subspace-topology + prop.product-continuity + prop.subspace-continuity ⇒ prop.tychonoff-cube

Embed using the evaluation map; conversely separate using finitely many coordinates

Suppose $X$ is completely regular. Let $I$ be the set of all continuous functions $X\to[0,1]$ and take $e(x)=(f(x))_{f\in I}$. By `prop.product-continuity`, $e$ is continuous. If $x\ne y$, then $\{y\}$ is a closed set not containing $x$, so there is $f\in I$ satisfying $f(x)=0$ and $f(y)=1$. Hence $e$ is injective.

> continued in proofs/imp.tychonoff-cube.en.2.md
