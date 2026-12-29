# imp.schwarz-pick · implication · draft translation

$$\left| \frac{f(z) - f(z_0)}{1 - \overline{f(z_0)} f(z)} \right| \le \left| \frac{z - z_0}{1 - \overline{z_0} z} \right|.$$

**Step four: Differential form.** Expand the chain rule at $w = 0$ ($z = z_0$):

$$F'(0) = \varphi_{f(z_0)}'(f(z_0))\cdot f'(z_0)\cdot \frac{1}{\varphi_{z_0}'(z_0)}.$$

The same proposition gives $\varphi_a'(w) = \dfrac{1 - |a|^2}{(1 - \overline{a}\, w)^2}$, hence $\varphi_a'(a) = \dfrac{1}{1 - |a|^2}$. Substituting gives

$$F'(0) = \frac{f'(z_0)(1 - |z_0|^2)}{1 - |f(z_0)|^2}.$$

By $|F'(0)| \le 1$ this is the differential form.

> continued in proofs/imp.schwarz-pick.en.3.md
