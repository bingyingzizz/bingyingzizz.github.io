# imp.fa-extension · implication · draft translation

**Linearity and norm preservation.** If $g_n\to x,h_n\to y$, then $\alpha g_n+\beta h_n\to\alpha x+\beta y$; taking limits on both sides of $u(\alpha g_n+\beta h_n)=\alpha u(g_n)+\beta u(h_n)$ gives linearity. From $\|u(g_n)\|\le\|u\|\|g_n\|$ we obtain $\|\tilde u(x)\|\le\|u\|\|x\|$, so $\|\tilde u\|\le\|u\|$. Restricting $\tilde u$ to the closed unit ball of $G$ gives the reverse inequality.

**Uniqueness.** If $v$ is another bounded linear extension, then by `thm.linear-continuous-bounded`, $v$ is continuous, so $v(x)=\lim_n v(g_n)=\lim_n u(g_n)=\tilde u(x)$.

> continued in proofs/imp.fa-extension.en.4.md
