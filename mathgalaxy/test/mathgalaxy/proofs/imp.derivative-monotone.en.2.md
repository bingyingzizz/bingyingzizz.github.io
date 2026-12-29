# imp.derivative-monotone · implication · draft translation

Conversely, suppose $f$ is increasing. Take a nonzero increment $h$ such that $x+h$ remains in the interval. Then $f(x+h)-f(x)$ is zero or has the same sign as $h$, so $\dfrac{f(x + h) - f(x)}{h} \ge 0$. Since limits preserve order (taking one-sided limits from within the interval at endpoints), $f'(x) \ge 0$. For a decreasing function the difference quotients are nonpositive, giving $f'(x)\le0$ in the same way.

**Criterion for strict increase.** Suppose $f$ is strictly increasing. We already know $f'\ge0$. If $f'$ vanished identically on some nondegenerate subinterval $J$, then in $J$ we could take two points $x<y$ and the mean value identity above would give $f(x)=f(y)$, a contradiction.

> continued in proofs/imp.derivative-monotone.en.3.md
