# imp.sine-harmonic-series-local-uniform · implication · draft translation

**Partial sums.** Write $z=e^{ix}$. By induction using `prop.exp-properties` we have $z^n=e^{inx}$. Since $z\ne1$ and $|z|=1$, the identity $(1-z)\sum_{n=1}^{M}z^n=z(1-z^M)$ and the triangle inequality for the modulus give the following estimate upon taking imaginary parts.
$$\left|\sum_{n=1}^{M}\sin(nx)\right|\le\left|\sum_{n=1}^{M}z^n\right|\le\frac{2}{|1-e^{ix}|}.$$

> continued in proofs/imp.sine-harmonic-series-local-uniform.en.4.md
