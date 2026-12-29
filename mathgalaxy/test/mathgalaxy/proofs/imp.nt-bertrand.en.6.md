# imp.nt-bertrand · implication · draft translation

Thus $N \le (2n)^{\sqrt{2n}}\,4^{2n/3}$. Combine this with $N\ge4^n/(2n)$ to get
$$\frac{4^{n}}{2n} \le (2n)^{\sqrt{2n}}\,4^{2n/3} \iff 4^{n/3} \le (2n)^{1+\sqrt{2n}}.$$
Set $g(n) := \frac{n}{3}\ln4-(1+\sqrt{2n})\ln(2n)$. The initial value can be checked exactly with integer arithmetic: $\sqrt{936}<153/5$ and $4^{780}>936^{158}$ (compare by repeated squaring and multiplication). Taking natural logarithms and dividing by five shows that the initial value is positive. Numerically, $g(468)=\frac{468}{3}\ln4-(1+\sqrt{936})\ln 936 \approx 216.2619-216.1548>0$. Furthermore, $g'(n)=\frac{\ln4}{3}-\frac{\ln(2n)}{\sqrt{2n}}-\frac{1+\sqrt{2n}}{n}$ is positive for $n\ge468$: the last two terms being subtracted decrease as 

> continued in proofs/imp.nt-bertrand.en.7.md
