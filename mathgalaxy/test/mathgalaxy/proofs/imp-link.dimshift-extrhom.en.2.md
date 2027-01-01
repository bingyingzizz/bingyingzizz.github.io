# imp-link.dimshift-extrhom · implication · reviewed translation

By `thm.mod-enough-projectives`, applied over the opposite ring, take a projective resolution of $K$, $Q_\bullet\to K$, and compose the augmentation with $K\hookrightarrow P$ to get
$$\cdots\to Q_1\to Q_0\to P\to M\to0.$$
Exactness at $Q_0$ follows from injectivity of $K\to P$, and exactness at $P$ follows from surjectivity of $Q_0\to K$ together with $K=\ker(P\to M)$. Hence this is a projective resolution of $M$. Write $L$ for the resolution with the augmentation removed, so $L_0=P$ and $L_{i+1}=Q_i$. By `thm.ext-balanced`, Ext may be computed by applying Hom into $N$ to these resolutions and taking cohomology. For $n\ge1$, the term in degree $n+1$ together with its two neighbours is exactly the

> continued in proofs/imp-link.dimshift-extrhom.en.3.md
