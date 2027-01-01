# imp.termwise-L1 · implication · reviewed translation

thm.termwise-integration + thm.absolute-implies-convergent + prop.measurable-closure + prop.finite-integral-consequences + thm.dct + prop.L1-vector-space + prop.integrability-criteria + prop.integral-abs-ineq ⇒ thm.termwise-L1

Dominate partial sums by the series of absolute values and apply dominated convergence to integrate term by term

Suppose $\sum_j \int |f_j| < \infty$.

**(1) Absolute convergence almost everywhere.** Set $g = \sum_j |f_j| \in L^+$. By termwise integration of nonnegative functions,

$$\int g = \sum_j \int |f_j| < \infty$$

> continued in proofs/imp.termwise-L1.en.2.md
