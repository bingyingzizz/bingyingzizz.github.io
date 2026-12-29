# imp.fourier-transform-rules · implication · draft translation

In the next two formulas $f'$ and $xf$ still belong to Schwartz space by `prop.schwartz-closed-derivative-x`, so their integrals converge absolutely by `prop.fourier-transform-well-defined`. By `prop.complex-exp-polar`, $|e^{i\theta}|=1$.

**(4) Differentiation.** Fix $\xi$; $g(x)=e^{-2\pi ix\xi}$ satisfies $|g|=1$ and $g'=-2\pi i\xi g$ is bounded too. By `lem.schwartz-integration-by-parts`, $\widehat{f'}(\xi)=-\int fg'=2\pi i\xi\hat f(\xi)$.

> continued in proofs/imp.fourier-transform-rules.en.3.md
