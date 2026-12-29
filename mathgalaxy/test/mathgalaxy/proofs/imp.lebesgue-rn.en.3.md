# imp.lebesgue-rn · implication · draft translation

**② Take the supremum.** Put $a := \sup\{ \int f\,d\mu : f \in \mathcal{F} \} \le \nu(X) < \infty$ (finiteness of $\nu$ is used here). Choose $f_n \in \mathcal{F}$ with $\int f_n\,d\mu \to a$, and put $g_n := \max(f_1, \ldots, f_n) \in \mathcal{F}$ and $f := \sup_n f_n$. Then $g_n \uparrow f$, $\int g_n\,d\mu \ge \int f_n\,d\mu$, so $\lim_n \int g_n\,d\mu = a$. By the **MCT** (`thm.mct`), $\int_E f\,d\mu = \lim_n \int_E g_n\,d\mu \le \nu(E)$, hence $f \in \mathcal{F}$ and $\int f\,d\mu = a$.

> continued in proofs/imp.lebesgue-rn.en.4.md
