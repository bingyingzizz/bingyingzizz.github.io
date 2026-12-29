# imp.bounded-gives-lq · implication · draft translation

Then $g_n$ is bounded and of finite-measure support, with $\|g_n\|_q<\infty$ (discard the $n$ for which $\|g_n\|_q=0$ if necessary). Put

$$f_n := \frac{|g_n|^{q-1}s}{\|g_n\|_q^{\,q-1}}$$

(when $q=1$, interpret $|g_n|^{0}$ as $\chi_{\{g_n\ne0\}}$). Then $f_n$ is bounded and of finite-measure support, with $\|f_n\|_p=1$ (when $q>1$, compute the integral using $(q-1)p=q$; when $q=1$, it has modulus one on a set of positive measure and is zero elsewhere). By $|g|\ge|g_n|$,

$$\int f_n g=\int |f_n||g| \ge \int \frac{|g_n|^{q-1}|g_n|}{\|g_n\|_q^{\,q-1}}=\|g_n\|_q ,$$

> continued in proofs/imp.bounded-gives-lq.en.7.md
