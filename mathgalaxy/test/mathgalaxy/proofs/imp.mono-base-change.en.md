# imp.mono-base-change · implication · draft translation

def.fibered-product + def.mono + def.subobject ⇒ prop.mono-base-change

Verify left cancellability and factorization using the universal property of the pullback

Denote the other projection by $p:P\to Y$. If $qa=qb$, then $ipa=fqa=fqb=ipb$; monicity of $i$ gives $pa=pb$. Both projections agree, so uniqueness of the pullback gives $a=b$.

If $g=qh$, then $fg=iph$. Conversely, if $fg=ik$, the compatible pair $(k,g)$ uniquely determines $h:T\to P$ satisfying $ph=k$ and $qh=g$. Hence changing to an isomorphic representative does not change which arrows factor. The two resulting projections factor through one another, and cancellability of monomorphisms shows that the two factorizations are inverse to each other.

> continued in proofs/imp.mono-base-change.en.2.md
