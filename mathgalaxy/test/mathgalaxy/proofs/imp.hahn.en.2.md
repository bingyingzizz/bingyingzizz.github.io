# imp.hahn · implication · draft translation

If $E$ is positive, take $B=E$. Otherwise put $R_1=E$. At step $j$ stop if $R_j$ is positive. Otherwise select the least positive integer $n_j$ such that $R_j$ contains a measurable set $E_j$ satisfying $\nu(E_j)<-1/n_j$. After choosing such $E_j$ put $R_{j+1}=R_j\setminus E_j$.

Put $B=E\setminus\bigcup E_j$. The removed sets are pairwise disjoint, so countable additivity gives $\nu(E)=\nu(B)+\sum_j\nu(E_j)$. The left side is finite, no term on the right can be positive infinity, and terms of the series are negative. Thus $\nu(B)$ is finite, the series converges absolutely and $\nu(B)=\nu(E)+\sum_j|\nu(E_j)|\ge\nu(E)$.

> continued in proofs/imp.hahn.en.3.md
