# imp.ab5-dual-zero · implication · draft translation

Take any $X$ and write $S=\bigoplus_{i\ge0}X$. Denote the sum of the first $n$ summands by $F_n$ and the sum of the remaining summands by $T_n$. Each $T_n$ is the kernel of the projection $S\to F_n$. Form $L=\varprojlim_n T_n$. Composing the legs with the inclusions gives a single map $L\to S$, which is monic because the legs are jointly monic. Thus $L\cap F_n=0$. Apply AB5 to take the filtered colimit of the exact sequences $0\to F_n\to S\to S/F_n\to0$. Since $\varinjlim F_n=S$ by the universal property of the coproduct, we get $\varinjlim S/F_n=0$. Each $L\to S/F_n$ is monic, so a second application of AB5 gives $L=0$.

> continued in proofs/imp.ab5-dual-zero.en.3.md
