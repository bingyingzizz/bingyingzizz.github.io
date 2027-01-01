# imp.fourier-transform-rules · implication · reviewed translation

For the next two identities, $f'$ and $xf$ still belong to the Schwartz space by `prop.schwartz-closed-derivative-x`, so the associated transform integrals converge absolutely by `prop.fourier-transform-well-defined`. Also `prop.complex-exp-polar` gives $|e^{i\theta}|=1$.

**(4) Differentiation.** Fix $\xi$. Define $g(x)=e^{-2\pi ix\xi}$, for which $|g|=1$, and $g'=-2\pi i\xi g$ is bounded as well. Applying `lem.schwartz-integration-by-parts` yields $\widehat{f'}(\xi)=-\int fg'=2\pi i\xi\hat f(\xi)$.

> continued in proofs/imp.fourier-transform-rules.en.3.md
