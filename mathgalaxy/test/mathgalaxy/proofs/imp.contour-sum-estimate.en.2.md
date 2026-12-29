# imp.contour-sum-estimate · implication · draft translation

Split each small interval at corner points and apply the Newton–Leibniz formula to both components of $\gamma$ to obtain $\gamma(t_j)-\gamma(t_{j-1})=\int_{t_{j-1}}^{t_j}\gamma'(t)\,dt$. Write $\omega(\delta)=\sup_{|s-t|\le\delta}|u(s)-u(t)|$. By additivity of integration, the modulus of the difference between the partition sum and contour integral is at most
$$\sum_j\int_{t_{j-1}}^{t_j}|u(\tau_j)-u(t)|\,|\gamma'(t)|\,dt\le L\omega(\|\Delta\|).$$
Apply Heine–Cantor to the real and imaginary parts of $u$ separately and bound the complex difference modulus by the sum of the absolute differences of the components. Then $u$ is uniformly continuous on the closed interval, and the right side tends to

> continued in proofs/imp.contour-sum-estimate.en.3.md
