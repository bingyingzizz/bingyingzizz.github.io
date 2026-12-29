# imp.L1-simple-regular · implication · draft translation

Now suppose that the measure satisfies the extra Euclidean-space conditions. By `thm.completion`, each measurable set in the completion differs from a Borel set by a null set. Thus it suffices to approximate the indicator of a finite-measure Borel set $E$.

By `prop.regular-borel-euclidean`, given $\delta>0$, choose compact $K\subseteq E$ and open $V\supseteq E$ with $\mu(V\setminus K)<\delta$. Choose a bounded open ball containing $K$, denoted $B$, and set $U=V\cap B$. Every point of $K$ lies in a bounded open box (a Cartesian product of bounded open intervals) contained in $U$. By compactness take a finite subcover. The indicator of its union and $\chi_E$ can differ only on $V\setminus K$.

> continued in proofs/imp.L1-simple-regular.en.3.md
