# imp.gaussian-first-moment · implication · draft translation

prop.nonnegative-improper-lebesgue + thm.ftc-riemann-part2 + thm.derivative-rules + prop.exp-properties + def.exp-function ⇒ prop.gaussian-first-moment

First moment of a Gaussian on a half-line

By `prop.exp-properties` and the chain rule, the derivative of $-e^{-a x^2}/(2a)$ is $x e^{-a x^2}$. Using `thm.ftc-riemann-part2`,
$$\int_0^R x e^{-a x^2}\,dx=\frac{1-e^{-aR^2}}{2a}.$$
For $s\ge0$, the exponential series gives $e^s\ge1+s$ and the addition formula gives $0<e^{-s}=1/e^s\le1/(1+s)$. Taking $s=aR^2$, the right side tends to zero. Apply `prop.nonnegative-improper-lebesgue` to conclude.

[Chinese original](./imp.gaussian-first-moment.md)
