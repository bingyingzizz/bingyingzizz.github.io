# imp.ac-measure · implication · draft translation

**($\Leftarrow$)** Assume $\mu\ll m$. By `prop.ac-and-variations`, $|\mu|\ll m$. The absolute continuity criterion for the finite positive measure $|\mu|$ gives: for every $\varepsilon>0$, there is $\delta>0$ such that when $m(E)<\delta$, $|\mu|(E)<\varepsilon$. Here take half the desired error first to obtain a strict inequality. For any finite family of pairwise disjoint intervals $I_j=(a_j,b_j]$ with total length below this threshold, let $E=\bigsqcup_j I_j$. Then

$$
\sum_j|F(b_j)-F(a_j)|=\sum_j|\mu(I_j)|\le|\mu|(E)<\varepsilon.
$$

Hence $F$ is absolutely continuous.

> continued in proofs/imp.ac-measure.en.4.md
