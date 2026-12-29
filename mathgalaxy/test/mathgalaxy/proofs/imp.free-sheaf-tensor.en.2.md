# imp.free-sheaf-tensor · implication · draft translation

$$\begin{aligned}
\operatorname{Hom}_{\mathbb Z}(\mathbb Z[X]\otimes\mathbb Z[Y],N)
&\cong\operatorname{Hom}_{\mathcal T}(X,\underline{\operatorname{Hom}}_{\mathbb Z}(\mathbb Z[Y],N))\\
&\cong\operatorname{Hom}_{\mathcal T}(X,N^Y)\\
&\cong\operatorname{Hom}_{\mathcal T}(X\times Y,N)\\
&\cong\operatorname{Hom}_{\mathbb Z}(\mathbb Z[X\times Y],N).
\end{aligned}$$

The second step is the free-source formula of `prop.internal-hom-representation`, the third uses the exponential adjunction provided by `prop.topos-cartesian-closed`, and the last uses the universal property of a free object again. All correspondences are natural in $X,Y,N$, so `lem.yoneda` gives the required isomorphism.

[Chinese original](./imp.free-sheaf-tensor.md)
