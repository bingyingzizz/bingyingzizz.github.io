# Jordan's lemma　`lem.jordan`
English entry · root `../`
[in graph](../#n=lem.jordan)　·　[Chinese page (authoritative)](./lem.jordan.md)

Assume that $f$ is continuous on $\{\, \operatorname{Im} z \ge 0,\ |z| \ge R_0 \,\}$ and satisfies

$$\lim_{R \to \infty}\ \max_{|z| = R,\ \operatorname{Im} z \ge 0} |f(z)| = 0.$$

For any $a > 0$, let $C_R$ denote the semicircle of radius $R$ in the upper half-plane, traversed counterclockwise from $R$ to $-R$. Then

$$\lim_{R \to \infty} \int_{C_R} f(z)\, e^{i a z}\,\mathrm{d}z = 0.$$

More precisely, under the bound $|f(z)| \le M_R$ on $C_R$,

$$\left| \int_{C_R} f(z)\, e^{i a z}\,\mathrm{d}z \right| \le \frac{\pi M_R}{a}.$$

> continued in nodes/lem.jordan.en.3.md
