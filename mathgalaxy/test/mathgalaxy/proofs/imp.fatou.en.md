# imp.fatou · implication · draft translation

prop.measurable-level-sets + prop.nonnegative-integral-order + thm.mct ⇒ lem.fatou

MCT $\implies$ Fatou's lemma

Set $g_n = \inf_{k \ge n} f_k$. It is nonnegative, and for every real $a$, $\{g_n<a\}=\bigcup_{k\ge n}\{f_k<a\}$, so for each rational $q$, the set $\{g_n>q\}=\bigcup_{j\ge1}\{g_n<q+1/j\}^{c}$ is measurable. By the level-set criterion, $g_n$ is measurable.

$\cdot$ The inequality $g_n \le f_k$ holds for every $k \ge n$, so monotonicity of nonnegative integrals gives $\int g_n \le \inf_{k\ge n} \int f_k$.

$\cdot$ The sequence $\{g_n\}$ is **increasing** in $L^{+}$ (the sets over which the infima are taken become smaller), and $\lim_n g_n = \liminf_k f_k$.

> continued in proofs/imp.fatou.en.2.md
