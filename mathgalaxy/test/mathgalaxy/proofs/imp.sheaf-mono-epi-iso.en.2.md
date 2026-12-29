# imp.sheaf-mono-epi-iso · implication · draft translation

**1.** Suppose $u$ is monic and epic. For $s \in G(X)$, put
$$R = \{\, g : Y \to X \mid g^{*}s \in u_{Y}(F(Y)) \,\}.$$
This is a sieve, and by `prop.sheaf-epi-criterion` it is covering. The map $u$ is pointwise injective, so for every $g \in R$ the corresponding restricted section has a unique preimage $t_{g}$, and $g \mapsto t_{g}$ is a natural transformation $R \to F$. By `def.sheaf`, this natural transformation arises uniquely from some $t \in F(X)$. The sections $u(t)$ and $s$ agree on $R$. Since $G$ is separated, $u(t) = s$. Thus $u$ is pointwise bijective and is an isomorphism.

> continued in proofs/imp.sheaf-mono-epi-iso.en.3.md
