# imp.additive-functor-preserves-triangles · implication · draft translation

**$F$ preserves mapping cones.** By `prop.additive-iff-preserves-biproduct`, additive functors preserve finite biproducts together with their inclusions and projections. Therefore $F\bigl(M(f)^{n}\bigr) \cong FK^{n+1} \oplus FL^{n}$, and the block differential is transformed degreewise:
$$F\begin{pmatrix} -d_{K}^{n+1} & 0 \\ f^{n+1} & d_{L}^{n} \end{pmatrix} = \begin{pmatrix} -Fd_{K}^{n+1} & 0 \\ Ff^{n+1} & Fd_{L}^{n} \end{pmatrix}.$$
By `def.mapping-cone`, this is exactly the differential of $M(Ff)$. The inclusion $L \to M(f)$ and projection $M(f) \to K[1]$ are similarly sent to the corresponding inclusion and projection, and $F(K[1]) = (FK)[1]$ (the signs of the

> continued in proofs/imp.additive-functor-preserves-triangles.en.3.md
