# imp.q22-complex-power · implication · draft translation

Using the values of the power given by `def.logarithm-branch`, suppose there is a continuous branch $F$ on the punctured complex plane and put $z=e^{it}$. The ratio $F(e^{it})e^{-i\alpha t}$ is continuous and takes values only in $\{e^{2\pi i k\alpha}:k\in\mathbb Z\}$, so it is constant. Indeed, if it took two distinct values, its real or imaginary part would take every value in a nondegenerate interval by `thm.ivt` (the intermediate value theorem), contradicting countability. Comparing the values at $t=0,2\pi$ gives $e^{2\pi i\alpha}=1$. The period and modulus formulas in `prop.complex-exp-polar` then give $\alpha\in\mathbb Z$. Conversely, integer powers are themselves single-valued and holomorphic.

[Chinese original](./imp.q22-complex-power.md)
