# imp.differentiation-general · implication · draft translation

$$\frac{1}{m(E_r)} \int_{E_r} |f(y) - f(x)| dy \le \frac{1}{m(E_r)} \int_{B(x, r)} |f(y) - f(x)| dy \le \frac{1}{\alpha\, m(B(x, r))} \int_{B(x, r)} |f(y) - f(x)| dy$$

**② Conclude the first limit.** By the definition of $x \in L_f$, the rightmost expression tends to zero as $r \to 0$. Hence the first limit is zero.

**③ The second limit.** Each set lies in a bounded ball, so a locally integrable function is integrable over it. Apply linearity of integration separately to real and imaginary parts, move the constant term inside the integral, and apply `prop.integral-abs-ineq` to obtain

> continued in proofs/imp.differentiation-general.en.3.md
