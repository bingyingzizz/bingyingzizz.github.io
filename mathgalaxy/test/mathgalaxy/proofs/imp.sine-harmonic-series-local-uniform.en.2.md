# imp.sine-harmonic-series-local-uniform · implication · draft translation

**Denominator.** For $x\in(0,2\pi)$ put $y=x/2\in(0,\pi)$. The exponential addition law, multiplicativity of the modulus and Euler's formula give
$$|1-e^{ix}|=|e^{iy}(e^{-iy}-e^{iy})|=2|\sin y|.$$
By `prop.trig-principal-intervals`, the cosine is strictly decreasing on $[0,\pi]$ with image $[-1,1]$, so $|\cos y|<1$. By `prop.trig-quotient-rules`, we have $\sin^2 y=1-\cos^2 y>0$. The sine is differentiable and hence continuous. Composition and taking the absolute value therefore give a positive continuous denominator.

> continued in proofs/imp.sine-harmonic-series-local-uniform.en.3.md
