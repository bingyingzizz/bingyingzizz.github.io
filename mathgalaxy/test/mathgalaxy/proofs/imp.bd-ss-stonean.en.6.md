# imp.bd-ss-stonean · implication · reviewed translation

For the convergence target, compute ordinary Ext via `prop.ext-is-rhom` on the above injective resolution, apply the adjunction, then use `prop.slice-shriek-projection` and `lem.ext-stonean-section`:
$$\begin{aligned}\operatorname{Ext}^n_{\mathcal T/S}(j_S^{-1}M,j_S^{-1}N)&\cong\operatorname{Ext}^n_{\mathcal T}(j_{S!}j_S^{-1}M,N)\\&\cong\operatorname{Ext}^n_{\mathcal T}(M\otimes\mathbb Z[S],N)\\&\cong\underline{\operatorname{Ext}}^n_{\mathbb Z}(M,N)(S).\end{aligned}$$
Only the last step uses the fact that $S$ is Stonean: by `prop.condab-section`, taking sections on $S$ is exact, and therefore commutes with cohomology of internal derived Hom. Naturality is contravariant in $M$ and covariant in $N$; it

> continued in proofs/imp.bd-ss-stonean.en.7.md
