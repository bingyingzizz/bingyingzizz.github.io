# imp.fchaus-sheaf · implication · reviewed translation

def.free-compact-hausdorff + prop.fchaus-pretopology + def.sheaf ⇒ prop.fchaus-sheaf

The sheaf condition is preservation of finite products

**Proof.** Covers are finite decompositions $F=\coprod_{i\in I}F_{i}$ (`prop.fchaus-pretopology`). The sheaf condition requires
$$X(F)\longrightarrow\prod_{i}X(F_{i})\rightrightarrows\prod_{i,j}X(F_{i}\times_{F}F_{j})$$
to be an equalizer. For $i=j$ the inclusion is monic, $F_{i}\times_{F}F_{i}=F_{i}$ and both projections are identities. For $i\ne j$ we have $F_{i}\times_{F}F_{j}=\emptyset$.

> continued in proofs/imp.fchaus-sheaf.en.2.md
