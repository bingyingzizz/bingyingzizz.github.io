# imp.L1-simple-regular · implication · draft translation

Define $h(x)=\max(0,1-d(x,K)/r)$. It is continuous, equals one on $K$, and vanishes outside $U$. Its support (closure of the nonzero set) is contained in the closure of the bounded open set $U$, so it is closed and bounded and hence compact by `cor.heine-borel`. Thus $h$ is a compactly supported continuous function, and its difference from the indicator can be nonzero only in the intervening region above and has modulus at most one. If $K$ is empty take the zero function. Approximate each of the finitely many nonzero level sets this way. If the first approximation error is less than $\varepsilon/2$, take $\delta=\varepsilon/(2+2\sum_j |a_j|)$, and the coefficient-weighted error is at most 

> continued in proofs/imp.L1-simple-regular.en.5.md
