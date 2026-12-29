# imp.mf2-lie-derivative-laws · implication · draft translation

**Tensor products and contraction.** By `prop.tensor-pullback-laws`, $\varphi_t^*(T\otimes S)=\varphi_t^*T\otimes\varphi_t^*S$. Differentiating in $t$ gives the tensor product rule. By `prop.tensor-contraction-laws`, pullback commutes with contraction. Contraction is a finite sum of components and also commutes with differentiation with respect to $t$; hence $\mathcal L_X$ commutes with contraction.

**One-forms.** The expression $\omega(Y)$ is the contraction of $Y\otimes\omega$. The preceding properties give
$$X\bigl(\omega(Y)\bigr)=(\mathcal L_X\omega)(Y)+\omega([X,Y]),$$
Rearrangement gives the one-form formula.

> continued in proofs/imp.mf2-lie-derivative-laws.en.5.md
