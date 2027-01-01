# imp.discrete-iff-constant · implication · reviewed translation

**(1) and (2).** On the test site of `def.condensed-set`, for a discrete set $E$ and any condensed set $Y$, a natural transformation from the constant presheaf $\Delta E$ to $Y$ is exactly a function $E\to Y(*)$, because every object has a unique map to the singleton. Constant functions give $\Delta E\to\underline E$. Each $f:S\to E$ has finite image, and its nonempty fibers supply a finite clopen decomposition. Pull the section specified by $e\in E$ back to its fiber; then the finite coproduct criterion of `prop.condensed-criterion` glues these uniquely into a section in $Y(S)$. For the empty decomposition use $Y(\emptyset)=*$. Pulling back along any test map pulls back these pieces and discards the emp

> continued in proofs/imp.discrete-iff-constant.en.3.md
