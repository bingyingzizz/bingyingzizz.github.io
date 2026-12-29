# imp.presheaf-projective-failure · implication · draft translation

lem.presheaf-mono-pointwise + prop.set-mono-epi + def.projective-object ⇒ ex.presheaf-projective-failure

The epimorphism from the regular action to the singleton has no equivariant section

In the category of sets, lifting a map from a singleton to $B$ along an epimorphism $p:A\to B$ only requires choosing an element of the fiber over the specified point. This is guaranteed by `prop.set-mono-epi`, so the singleton set is projective.

Use the convention $g\circ h=gh$ in $BG$. Take the presheaf $R(*)=G$ and set $R(g)(x)=xg$; then $R(h)R(g)(x)=xgh=R(gh)(x)$. The unique natural transformation from $R$ to the constant singleton presheaf $1$ is pointwise surjective, hence epic by `lem.presheaf-mono-pointwise`.

> continued in proofs/imp.presheaf-projective-failure.en.2.md
