# imp.commuting-flows · implication · draft translation

**(2) implies (3).** Fix $s\in J$ and set $c(t)=\varphi_s(\psi_t(p))$ for $t\in K$. Taking $t=0$ shows that $\varphi_s(p)$ is defined and $c(0)=\varphi_s(p)$. By the chain rule and (2),
$$c'(t)=(\mathrm d\varphi_s)_{\psi_t(p)}\bigl(Y_{\psi_t(p)}\bigr)=Y_{c(t)}.$$
Thus $c$ is an integral curve of $Y$ starting at $\varphi_s(p)$, defined on $K$. By the time-translation property in `thm.maximal-flow` and uniqueness in `thm.flow-local`, $\psi_t(\varphi_s(p))$ is defined for $t\in K$ and equals $c(t)$.

> continued in proofs/imp.commuting-flows.en.3.md
