# imp.coproduct-chaus · implication · draft translation

**Infinitely many nonempty summands.** The nonempty summands form an open cover of $X$ with no finite subcover, so $X$ is not compact. Fix an index $a$. The characteristic function of $S_a$ is continuous on $X$ and thus extends to $\chi_a:\beta X\to\{0,1\}$. Let $U_a=\chi_a^{-1}(1)$; it is clopen and $U_a\cap e_X(X)=e_X(S_a)$. Since $e_X(X)$ is dense and $U_a$ is open, $e_X(S_a)$ is dense in $U_a$. On the other hand $S_a$ is compact. Applying `prop.compact-hausdorff-closed-map` to $e_X|_{S_a}$, we see $e_X(S_a)$ is closed in $\beta X$. Thus $U_a=e_X(S_a)$.

> continued in proofs/imp.coproduct-chaus.en.4.md
