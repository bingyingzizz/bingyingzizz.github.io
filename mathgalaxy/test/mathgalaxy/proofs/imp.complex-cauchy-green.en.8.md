# imp.complex-cauchy-green · implication · draft translation

First: $P = u$, $Q = -v$, yielding $\iint(-v_x - u_y)$. Second: $P = v$, $Q = u$, yielding $\iint(u_x - v_y)$. Together they give

$$\int_{\partial\Omega} f\,\mathrm{d}z = \iint_{\Omega}\left[ -(u_y + v_x) \right]\mathrm{d}x\mathrm{d}y + i\iint_{\Omega}(u_x - v_y)\,\mathrm{d}x\mathrm{d}y.$$

**Step 3: Recognize the right side as $2i f_{\bar z}$.** By the formula for complex partial derivatives,

$$2i\,\frac{\partial f}{\partial \bar z} = 2i \cdot \frac{1}{2}\left[ (u_x - v_y) + i(v_x + u_y) \right] = -(v_x + u_y) + i(u_x - v_y),$$

which agrees termwise with the real and imaginary parts above.

> continued in proofs/imp.complex-cauchy-green.en.9.md
