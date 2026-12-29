# imp.L1-simple-regular · implication · draft translation

thm.simple-approximation + thm.mct + prop.L1-vector-space + prop.regular-borel-euclidean + thm.completion + def.compact + prop.integrability-criteria + prop.compact-basic-operations + cor.heine-borel ⇒ thm.approximation-L1

First approximate by simple functions, then control errors using compact and open sets

For nonnegative integrable $h$, choose nonnegative simple functions $s_n\uparrow h$. Monotone convergence and linearity yield $\int|h-s_n|=\int h-\int s_n\to0$. Apply this separately to the positive and negative parts of the real and imaginary components, then add the errors by the triangle inequality. Every nonzero level set of the resulting integrable simple function has finite measure.

> continued in proofs/imp.L1-simple-regular.en.2.md
