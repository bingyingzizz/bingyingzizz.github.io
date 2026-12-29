# imp.lusin · implication · draft translation

**④ Return to $f$ and choose a compact set.** On $C=G_1^c\cap B^c$, $f=f_M$, so $f|_C$ is continuous and $m(C^c)<\varepsilon/2$. The set $C$ is measurable. By the definition of completion, choose a Borel set $D\subseteq C$ such that $m(C\setminus D)=0$. By `prop.regular-borel-euclidean`, there exists a compact set $E\subseteq D$ satisfying $m(D\setminus E)<\varepsilon/2$, hence $m(C\setminus E)<\varepsilon/2$. Then $m([a,b]\setminus E)<\varepsilon$ and $f|_E$ is continuous. $\blacksquare$

Apply `prop.markov-integral` at each error threshold, then use countable subadditivity to bound the measure of the exceptional set.

[Chinese original](./imp.lusin.md)
