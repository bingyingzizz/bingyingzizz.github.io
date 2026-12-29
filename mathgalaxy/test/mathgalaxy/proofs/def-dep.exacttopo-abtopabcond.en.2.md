# def-dep.exacttopo-abtopabcond · implication · draft translation

**Local lifting.** Given a compact Hausdorff space $S$ within the bound and a continuous map $f:S\to M''$, by `prop.weak-hausdorff-basic`, $f(S)$ is compact and Hausdorff. By hypothesis take a compact Hausdorff subspace $K\subseteq M$ with $f(S)\subseteq v(K)$. Likewise $v(K)$ is Hausdorff.

For each $s\in S$, use `ax.choice` to choose $k_s\in K$ satisfying $v(k_s)=f(s)$. The choice need not be continuous on $S$. First give the underlying set $I=S_{\mathrm{disc}}$ the discrete topology, and by `prop.free-chaus-universal` extend $s\mapsto s$ and $s\mapsto k_s$, respectively, to

$$p:\beta I\longrightarrow S,\qquad h:\beta I\longrightarrow K.$$

> continued in proofs/def-dep.exacttopo-abtopabcond.en.3.md
