# imp.L1-simple-regular · implication · draft translation

prop.dense-simple-compact-support + prop.L1-vector-space + prop.regular-borel-euclidean + thm.completion + def.compact + prop.compact-basic-operations + cor.heine-borel ⇒ thm.approximation-L1

First approximate by simple functions, then control errors using compact and open sets

Apply `prop.dense-simple-compact-support` with $p=1$. There is a simple function $\varphi=\sum_j a_j\chi_{E_j}$ whose nonzero set has finite measure, with $\int|f-\varphi|\,d\mu<\varepsilon/2$. Take the nonzero level sets to be the pairwise disjoint $E_j$; each has finite measure. This proves the first assertion on an arbitrary measure space.

> continued in proofs/imp.L1-simple-regular.en.2.md
