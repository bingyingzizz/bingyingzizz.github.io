# imp.monotone-inverse · implication · reviewed translation

Put $y_{-} := f(x_0 - \varepsilon)$ and $y_{+} := f(x_0 + \varepsilon)$ and take $\delta := \min\{y_0 - y_{-},\ y_{+} - y_0\} > 0$.

Then $|y - y_0| < \delta$ gives $y_{-} < y < y_{+}$. By monotonicity from step 3 we get $x_0 - \varepsilon < f^{-1}(y) < x_0 + \varepsilon$, that is, $|f^{-1}(y) - x_0| < \varepsilon$. At a left endpoint reduce the tolerance to keep the right comparison point in the interval and take $\delta=y_+-y_0$ to obtain $x_0\le f^{-1}(y)<x_0+\varepsilon$. At a right endpoint use the left comparison point and $\delta=y_0-y_-$ to obtain $x_0-\varepsilon<f^{-1}(y)\le x_0$. Throughout, consider only points of the image interval.

> continued in proofs/imp.monotone-inverse.en.4.md
