# imp.internal-hom-slice-value · implication · reviewed translation

Let $H=\underline{\mathrm{Hom}}_{\mathbb Z}(M,N)$. By `prop.free-abelian-sheaf-adjunction`, $H(X)=\mathrm{Hom}(\mathbb Z[X],H)$; by the adjunction between tensor and internal Hom, together with swapping the tensor factors, this is identified with $\mathrm{Hom}(M\otimes\mathbb Z[X],N)$. By `prop.slice-shriek-projection`, $M\otimes\mathbb Z[X]\cong j_!j^{-1}M$. Then using `prop.abelian-slice-adjunction`, in the form $j_!\dashv j^{-1}$, and finally `prop.topos-morphism-abelian-adjunction`, in the form $j^{-1}\dashv j_*$, we obtain in turn the morphism group in the slice and the last expression. The correspondences given by these adjunctions are all natural and preserve addition.

[Chinese original](./imp.internal-hom-slice-value.md)
