# imp.mct · implication · reviewed translation

**(3) Put $\alpha\varphi$ into $E_{n}$.** Let $E_n = \{x : f_n(x) \ge \alpha\varphi(x)\}$, which are measurable. Since $f_{n}$ increases, $E_{n}$ increases. Moreover $\bigcup_n E_n = X$: if $\varphi(x) = 0$, then $x \in E_1$. If $\varphi(x) > 0$, then $\alpha\varphi(x) < \varphi(x) \le f(x)$ (using $\alpha < 1$), while $f_{n}(x) \uparrow f(x)$, so for some $n$, $f_{n}(x) > \alpha\varphi(x)$. Consequently

$$\int f_n \ge \int_{E_n} f_n \ge \alpha\int_{E_n} \varphi$$

**(4) Let $n \to \infty$.** By property (d) of the simple function integral, $A \mapsto \int_A \varphi d\mu$ is a **measure** on $\mathcal{M}$. Apply its continuity from below to the increasing sequence $E_{n} \uparrow X$:

> continued in proofs/imp.mct.en.3.md
