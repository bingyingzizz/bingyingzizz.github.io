# imp.approximate-identity-schwartz · implication · draft translation

**Estimate.** Given $\varepsilon>0$, take $\eta$ above such that $|t|<\eta\implies|f(x-t)-f(x)|<\varepsilon$ for every $x$. By the absolute-value inequality for integrals and $K_\delta>0$,
$$|(f*K_\delta)(x)-f(x)|\le\int K_\delta(t)|f(x-t)-f(x)|dt\le\varepsilon\int_{|t|<\eta}K_\delta+2M\int_{|t|\ge\eta}K_\delta\le\varepsilon+2M\int_{|t|\ge\eta}K_\delta(t)\,\mathrm{d}t$$
(the mass is one). By `thm.gaussian-kernels-good`(3), as $\delta\downarrow0$ the last term $\to0$, independently of $x$. Therefore $\limsup_{\delta\downarrow0}\sup_x|f*K_\delta-f|\le\varepsilon$, with $\varepsilon$ arbitrary. ∎

[Chinese original](./imp.approximate-identity-schwartz.md)
