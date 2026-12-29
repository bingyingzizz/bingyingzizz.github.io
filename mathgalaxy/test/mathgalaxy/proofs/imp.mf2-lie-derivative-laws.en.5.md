# imp.mf2-lie-derivative-laws · implication · draft translation

**Commutator.** Set $K=[\mathcal L_X,\mathcal L_Y]-\mathcal L_{[X,Y]}$. Applying the tensor product rule twice produces cross terms that cancel on subtraction, so $K$ still satisfies the tensor product rule and commutes with contraction. On functions, $Kf=X(Yf)-Y(Xf)-[X,Y]f=0$. On a vector field $Z$, the Jacobi identity in `prop.vector-fields-lie-algebra` gives $KZ=[X,[Y,Z]]-[Y,[X,Z]]-[[X,Y],Z]=0$. For a one-form $\omega$ and arbitrary vector field $Z$, $0=K(\omega(Z))=(K\omega)(Z)+\omega(KZ)=(K\omega)(Z)$, hence $K\omega=0$. All these operations are local, and every tensor field in a chart is a finite sum of tensor products of functions, coordinate vector fields and coordinate one-for

> continued in proofs/imp.mf2-lie-derivative-laws.en.6.md
