# imp.lp-holder-interpolation · implication · reviewed translation

thm.holder + prop.essential-bound + prop.nonnegative-integral-order ⇒ prop.lp-inter-lr-in-lq

Splitting powers according to the interpolation parameter and applying Hölder's inequality

When $r=\infty$, $\lambda=p/q$, and by `prop.essential-bound` we have $|f|^q\le\|f\|_\infty^{q-p}|f|^p$ almost everywhere; integrate and take the $q$-th root.

When $r<\infty$, $\lambda q/p$ and $(1-\lambda)q/r$ are both positive and sum to one. Taking their reciprocals as conjugate exponents, apply Hölder's inequality to $|f|^{\lambda q}|f|^{(1-\lambda)q}$ to obtain

$$\int |f|^q\le\left(\int|f|^p\right)^{\lambda q/p}\left(\int|f|^r\right)^{(1-\lambda)q/r}.$$

Taking the $q$-th root gives the result.

[Chinese original](./imp.lp-holder-interpolation.md)
