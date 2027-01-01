# imp.fourier-transform-rules · implication · reviewed translation

prop.fourier-affine-modulation + prop.fourier-transform-well-defined + prop.schwartz-closed-derivative-x + lem.schwartz-integration-by-parts + thm.differentiate-under-integral + prop.exp-properties + prop.complex-exp-polar ⇒ prop.fourier-transform-rules

Affine transform identity, integration by parts, and differentiation with respect to a parameter

**(1)–(3) Translation, modulation, and dilation.** Substitute successively $(a,b,c)=(1,h,0),(1,0,h),(\delta,0,0)$ into `prop.fourier-affine-modulation`. The corresponding frequencies $(\xi+c)/a$ are $\xi,\xi+h,\xi/\delta$, and the factors outside the integrals are respectively $e^{2\pi ih\xi},1,\delta^{-1}$.

> continued in proofs/imp.fourier-transform-rules.en.2.md
