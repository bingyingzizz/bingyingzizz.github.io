# imp.cauchy-in-measure · implication · draft translation

**⑥ Entire sequence.** For $\varepsilon>0$,
$$\{|f_n-f|\ge\varepsilon\}\subseteq\{|f_n-g_j|\ge\varepsilon/2\}\cup\{|g_j-f|\ge\varepsilon/2\}.$$
Given $\eta>0$, choose $j$ so that the measure of the second term is $<\eta$ and $n_j$ is large enough for the Cauchy property to give a measure $<\eta$ for the first term when $n\ge n_j$ ($g_j=f_{n_j}$). Thus $f_n\to f$ in measure, and the subsequence $g_j$ converges almost everywhere. $\blacksquare$

The key to ② is $\sum 2^{-k} < \infty$, which ensures that the measures of the tail unions of bad sets tend to zero. Thus after removing a null set, each point lies in at most finitely many bad sets.

[Chinese original](./imp.cauchy-in-measure.md)
