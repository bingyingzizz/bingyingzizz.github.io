# imp.free-sheaf-tensor · implication · reviewed translation

$$\begin{aligned}
\operatorname{Hom}_{\mathbb Z}(\mathbb Z[X]\otimes\mathbb Z[Y],N)
&\cong\operatorname{Hom}_{\mathcal T}(X,\underline{\operatorname{Hom}}_{\mathbb Z}(\mathbb Z[Y],N))\\
&\cong\operatorname{Hom}_{\mathcal T}(X,N^Y)\\
&\cong\operatorname{Hom}_{\mathcal T}(X\times Y,N)\\
&\cong\operatorname{Hom}_{\mathbb Z}(\mathbb Z[X\times Y],N).
\end{aligned}$$
The second step is the free-source formula of `prop.internal-hom-representation`, the third uses the exponential adjunction given by `prop.topos-cartesian-closed`, and the last step uses the universal property of free objects again. All correspondences are natural in $X,Y,N$, so `lem.yoneda` gives the required isomorphism

> continued in proofs/imp.free-sheaf-tensor.en.4.md
