# imp.mct · implication · reviewed translation

prop.nonnegative-integral-order + prop.simple-integral-props + prop.measure-basic + prop.measurable-closure + def.integral-nonneg ⇒ thm.mct

Definition of the nonnegative integral $\implies$ monotone convergence theorem

**(1) One direction is immediate.** By $f_{n} \le f$ and monotonicity of the integral, $\int f_{n} \le \int f$, hence

$$\lim_{n\to\infty} \int f_n \le \int f$$

Only the other inequality remains.

**(2) Approximate $f$ from below by simple functions.** Take an arbitrary simple function $\varphi$ satisfying $0 \le \varphi \le f$, and any $\alpha \in (0, 1)$. We prove $\lim_n \int f_n \ge \alpha\int \varphi$.

> continued in proofs/imp.mct.en.2.md
