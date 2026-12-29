# imp.riemann-lebesgue-oscillatory · implication · reviewed translation

**2. Approximation in $L^1$.** Fix $\varepsilon>0$. By the Riemann criterion (`thm.riemann-criterion`) there is a partition $P$ with $U(f,P)-L(f,P)<\varepsilon/2$. On each subinterval let $\psi$ take the infimum of $f$ over the corresponding closed subinterval. Then $f-\psi$ is integrable and nonnegative except possibly at partition points, and

$$\int_a^b|f-\psi|\,dx\le U(f,P)-L(f,P)<\frac\varepsilon2 .$$

**3. Combining estimates.** We get

$$\Bigl|\int_{a}^{b} f e^{i\lambda x}\,dx\Bigr| \le \int_{a}^{b} |f - \psi|\,dx + \Bigl|\int_{a}^{b}\psi\, e^{i\lambda x}\,dx\Bigr| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2}$$

> continued in proofs/imp.riemann-lebesgue-oscillatory.en.3.md
