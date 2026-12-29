# imp.sheaf-epi-criterion · implication · reviewed translation

def.sheaf + thm.sheafification + prop.cech-properties + def.cech-functor + thm.presheaf-limits-colimits + def.fibered-product + def.mono ⇒ prop.sheaf-epi-criterion

Local surjectivity gives right cancellation, with the converse via the cokernel pair of the image inclusion

**Local lifting $\implies$ epimorphism.** Let $a, b : G \to H$ be sheaf morphisms with $a u = b u$. For $s \in G(X)$ choose a cover on which $s|_{X_{i}} = u(t_{i})$. Then
$$a(s)|_{X_{i}} = a u(t_{i}) = b u(t_{i}) = b(s)|_{X_{i}}.$$
Since $H$ is a sheaf and hence separated, $a(s) = b(s)$, so $a = b$.

> continued in proofs/imp.sheaf-epi-criterion.en.2.md
