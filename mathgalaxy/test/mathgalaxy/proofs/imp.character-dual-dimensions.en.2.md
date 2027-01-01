# imp.character-dual-dimensions · implication · draft translation

Fix $n\ge0$. By `prop.character-cogenerator` an abelian group is zero if and only if its character dual is zero. By `prop.character-tor-ext`, for every right module $A$ and $i>n$, $\operatorname{Tor}_i^R(A,M)$ and $\operatorname{Ext}^i_{R^{\mathrm{op}}}(A,M^+)$ vanish simultaneously. Regard $M$ as a right $R^{\mathrm{op}}$-module and apply `prop.flat-dimension-tor`; $\operatorname{fd}_R M\le n$ holds exactly when, for all such $A$ and $i>n$, $\operatorname{Tor}_i^{R^{\mathrm{op}}}(M,A)=0$. By `prop.tor-opposite` this group is naturally isomorphic to $\operatorname{Tor}_i^R(A,M)$. Applying `prop.id-vanishing` on the other side gives that both dimensions are simultaneously at most $n$.

> continued in proofs/imp.character-dual-dimensions.en.3.md
