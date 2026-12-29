# imp.internal-hom-slice-value · implication · draft translation

Put $H=\underline{\mathrm{Hom}}_{\mathbb Z}(M,N)$. By `prop.free-abelian-sheaf-adjunction`, $H(X)=\mathrm{Hom}(\mathbb Z[X],H)$. By tensor/internal Hom adjunction and swapping tensor factors, identify this with $\mathrm{Hom}(M\otimes\mathbb Z[X],N)$. By `prop.slice-shriek-projection`, obtain $M\otimes\mathbb Z[X]\cong j_!j^{-1}M$. Then use `prop.abelian-slice-adjunction` in the form $j_!\dashv j^{-1}$ and finally `prop.topos-morphism-abelian-adjunction` in the form $j^{-1}\dashv j_*$ to obtain successively the morphism group on the slice and the last expression. All these adjunction-induced correspondences are natural and additive.

[Chinese original](./imp.internal-hom-slice-value.md)
