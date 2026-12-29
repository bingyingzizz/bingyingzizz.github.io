# imp.integral-abs-ineq · implication · draft translation

$$\Bigl|\int f\,\mathrm{d}\mu\Bigr| = \alpha\int f\,\mathrm{d}\mu = \int \alpha f\,\mathrm{d}\mu \le \int |f|\,\mathrm{d}\mu;$$

- **Complex-valued case:** take $\alpha := e^{-i\theta}$, where $\theta := \arg\int f\,\mathrm{d}\mu$. Then $\alpha\int f = \bigl|\int f\bigr|$ is real, and by the complex integral definition and linearity of the complex integral,

$$\Bigl|\int f\,\mathrm{d}\mu\Bigr| = \int \alpha f\,\mathrm{d}\mu = \int \operatorname{Re}(\alpha f)\,\mathrm{d}\mu \le \int |\alpha f|\,\mathrm{d}\mu = \int|f|\,\mathrm{d}\mu,$$

> continued in proofs/imp.integral-abs-ineq.en.3.md
