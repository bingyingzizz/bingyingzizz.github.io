# imp.compact-open-discrete · implication · draft translation

Compare the basic open sets on both sides.
- If $X$ is discrete, the image $g(S)$ of any continuous map $g : S \to X$ from a compact Hausdorff space is finite (compact $\implies$ finite here because the singleton open cover of the image, a subspace of the discrete space $X$, cannot have a finite subcover unless the image is finite). By `def.compact-open-topology`, subbasic open sets of the compact-open topology are
$$W_{g,V} = \{\, f : X\to Y \;\mid\; f\bigl(g(S)\bigr)\subseteq V \,\} = \bigcap_{x \in F} \{\, f : f(x)\in V \,\},\qquad F := g(S).$$
- By `def.product-topology`, $\{f : f(x) \in V\}$ are precisely basic open sets for the **product topology** ($Y^{X} = \prod_{x\in X} Y$) with 

> continued in proofs/imp.compact-open-discrete.en.3.md
