# imp.archimedean-local-field-classification · implication · draft translation

**II. Constructing a real norm and proving finite dimension.** Set $\|x\|=|x|^{1/\theta}$. It is positive definite, and the formula for the absolute value on the real subfield gives homogeneity under scalars in $\mathbb R$. Apply the formula to integer binomial coefficients and use `thm.binomial` to expand $(x+y)^M$, obtaining
$$|x+y|^M\le\sum_{j=0}^M\left(\binom Mj\|x\|^j\|y\|^{M-j}\right)^\theta\le (M+1)(\|x\|+\|y\|)^{M\theta},$$
The last step uses that, before taking the $\theta$-th power, each term is nonnegative and at most the sum of the entire binomial expansion. Take the $M\theta$-th root. For any $a>1$, the binomial expansion gives 

> continued in proofs/imp.archimedean-local-field-classification.en.5.md
