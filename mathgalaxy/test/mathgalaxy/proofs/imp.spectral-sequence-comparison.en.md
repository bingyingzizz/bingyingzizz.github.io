# imp.spectral-sequence-comparison · implication · draft translation

def.spectral-sequence-morphism + def.spectral-sequence + prop.finite-filtration-comparison ⇒ prop.spectral-sequence-comparison

Take cohomology page by page, then compare the graded pieces of finite filtrations

**Later pages.** Suppose $f_s$ is an isomorphism at every position. By the first condition in `def.spectral-sequence-morphism`, $f_s$ commutes with the differential, so its inverse also does. Thus $f_s$ maps $\ker d_s$ and $\operatorname{im}d_s$ isomorphically onto the kernel and image on the other side, inducing an isomorphism on the quotient. By the second condition, this induced morphism is $f_{s+1}$. Induction starting at $s=r$ gives the first conclusion.

> continued in proofs/imp.spectral-sequence-comparison.en.2.md
