# imp.cg-function-space · implication · draft translation

**Proof.** Take a continuous map $g : T \to kC(X, Y)$ with compact Hausdorff domain and prove that $g(T)$ is closed in $kC(X,Y)$. $kC(X,Y)$ is a $k$-space by `prop.cg-coreflective`, so by `prop.cg-equivalent-conditions` it suffices to show that, for **every** compact Hausdorff $T'$ and continuous $h : T'\to kC(X,Y)$,
$$A := \{\, t'\in T' : h(t')\in g(T) \,\}$$
is closed in $T'$.
- For each $x\in X$, evaluation $\mathrm{ev}_{x} : kC(X,Y)\to Y$ is continuous (in the compact-open topology $\mathrm{ev}_{x}^{-1}(V)=\{f : f(\{x\})\subseteq V\}$ is subbasic open, and $k$-ification only makes the topology finer).
- Two maps $X\to Y$ are equal if and only if they are equal pointwise. Thus


> continued in proofs/imp.cg-function-space.en.3.md
